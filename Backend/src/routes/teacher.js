const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Quiz = require('../models/Quiz');
const Attempt = require('../models/Attempt');
const FlaggedContent = require('../models/FlaggedContent'); // Import FlaggedContent model
const auth = require('../middleware/auth');
const checkRole = require('../middleware/checkRole');

// @route   GET /api/teacher/students-progress
// @desc    Get all student progress for teachers
// @access  Private (Teacher)
router.get('/students-progress', auth, checkRole(['teacher']), async (req, res) => {
  try {
    const students = await User.find({ role: 'student' })
      .select('name email points level badges lastActive'); // Include lastActive
    res.json(students);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error fetching student progress');
  }
});

// @route   GET /api/teacher/students/:id/attempts
// @desc    Get a specific student's quiz attempts for teachers
// @access  Private (Teacher)
router.get('/students/:id/attempts', auth, checkRole(['teacher']), async (req, res) => {
  try {
    const attempts = await Attempt.find({ userId: req.params.id })
                                  .populate('quizId', 'title category')
                                  .sort({ createdAt: -1 });
    res.json(attempts);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error fetching student attempts');
  }
});

// @route   GET /api/teacher/quizzes/pending
// @desc    Get quizzes pending teacher approval
// @access  Private (Teacher)
router.get('/quizzes/pending', auth, checkRole(['teacher']), async (req, res) => {
  try {
    const pendingQuizzes = await Quiz.find({ status: 'pending' }).populate('createdBy', 'name'); // Show who created it
    res.json(pendingQuizzes);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error fetching pending quizzes');
  }
});

// @route   PUT /api/teacher/quizzes/:id/status
// @desc    Approve or reject a quiz
// @access  Private (Teacher)
router.put('/quizzes/:id/status', auth, checkRole(['teacher']), async (req, res) => {
  const { status } = req.body;
  if (!['approved', 'rejected'].includes(status)) {
    return res.status(400).json({ msg: 'Invalid status' });
  }
  try {
    const quiz = await Quiz.findById(req.params.id);
    if (!quiz) {
      return res.status(404).json({ msg: 'Quiz not found' });
    }
    quiz.status = status;
    await quiz.save();
    res.json({ msg: `Quiz status updated to ${status}`, quiz });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error updating quiz status');
  }
});

// @route   GET /api/teacher/content-moderation
// @desc    Get a list of content flagged by students/AI for moderation
// @access  Private (Teacher)
router.get('/content-moderation', auth, checkRole(['teacher']), async (req, res) => {
  try {
    const flaggedContent = await FlaggedContent.find({ status: 'pending' })
                                              .populate('reporterId', 'name email role')
                                              .sort({ createdAt: -1 });
    res.json(flaggedContent);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error fetching flagged content');
  }
});

// @route   PUT /api/teacher/content-moderation/:id/status
// @desc    Resolve or dismiss flagged content
// @access  Private (Teacher)
router.put('/content-moderation/:id/status', auth, checkRole(['teacher']), async (req, res) => {
  const { status } = req.body; // 'resolved' or 'dismissed'
  if (!['resolved', 'dismissed'].includes(status)) {
    return res.status(400).json({ msg: 'Invalid status' });
  }
  try {
    const flaggedItem = await FlaggedContent.findById(req.params.id);
    if (!flaggedItem) {
      return res.status(404).json({ msg: 'Flagged item not found' });
    }
    flaggedItem.status = status;
    flaggedItem.resolvedBy = req.user.id;
    flaggedItem.resolvedAt = Date.now();
    await flaggedItem.save();
    res.json({ msg: `Flagged item status updated to ${status}`, flaggedItem });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error updating flagged item status');
  }
});


module.exports = router;