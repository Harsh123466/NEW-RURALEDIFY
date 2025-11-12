const express = require('express');
const router = express.Router();
const Quiz = require('../models/Quiz');
const User = require('../models/User');
const Attempt = require('../models/Attempt');
const auth = require('../middleware/auth');
const checkRole = require('../middleware/checkRole');
const { awardGamification } = require('../utils/gamificationLogic'); // Import gamification logic

// --- Specific GET routes should come BEFORE generic :id GET routes ---

// @route   GET /api/quizzes/approved
// @desc    Get all approved quizzes for students
// @access  Private (Student)
router.get('/approved', auth, checkRole(['student']), async (req, res) => {
  try {
    const quizzes = await Quiz.find({ status: 'approved' }).select('-questions.correctAnswer -questions.points');
    res.json(quizzes);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   GET /api/quizzes/my-attempts
// @desc    Get all quiz attempts for the logged-in student
// @access  Private (Student)
router.get('/my-attempts', auth, checkRole(['student']), async (req, res) => {
  try {
    const attempts = await Attempt.find({ userId: req.user.id })
                                  .populate('quizId', 'title category')
                                  .sort({ createdAt: -1 });
    res.json(attempts);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error fetching attempts');
  }
});

// @route   GET /api/leaderboard
// @desc    Get global leaderboard
// @access  Private (Student/Teacher)
router.get('/leaderboard', auth, async (req, res) => {
  try {
    const leaderboard = await User.find({ role: 'student' })
      .select('name points level badges')
      .sort({ points: -1, level: -1 })
      .limit(20);
    res.json(leaderboard);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error fetching leaderboard');
  }
});

// --- Generic :id GET route comes AFTER specific GET routes ---

// @route   GET /api/quizzes/:id
// @desc    Get a single quiz (without correct answers)
// @access  Private (Student)
router.get('/:id', auth, checkRole(['student']), async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id).select('-questions.correctAnswer');
    if (!quiz || quiz.status !== 'approved') {
      return res.status(404).json({ msg: 'Quiz not found or not approved' });
    }
    res.json(quiz);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   POST /api/quizzes/submit/:id
// @desc    Submit a quiz attempt and apply gamification
// @access  Private (Student)
router.post('/submit/:id', auth, checkRole(['student']), async (req, res) => {
  const { answers } = req.body;
  const userId = req.user.id;

  try {
    const quiz = await Quiz.findById(req.params.id);
    if (!quiz || quiz.status !== 'approved') {
      return res.status(404).json({ msg: 'Quiz not found or not approved' });
    }

    let correctCount = 0;
    const detailedAnswers = [];
    let totalQuizPoints = 0;

    for (let i = 0; i < quiz.questions.length; i++) {
      const q = quiz.questions[i];
      const studentAnswerObj = answers.find(a => a.questionId === q._id.toString());
      const chosenAnswer = studentAnswerObj ? studentAnswerObj.chosenAnswer : '';

      const isCorrect = (chosenAnswer === q.correctAnswer);
      if (isCorrect) {
        correctCount++;
        totalQuizPoints += q.points;
      }

      detailedAnswers.push({
        questionId: q._id,
        chosenAnswer: chosenAnswer,
        isCorrect: isCorrect
      });
    }

    const { pointsEarned, newBadge, levelUp, newLevel } = await awardGamification(userId, correctCount, quiz.questions.length, quiz.category);

    const attempt = new Attempt({
      userId,
      quizId: quiz._id,
      score: correctCount,
      totalQuestions: quiz.questions.length,
      pointsEarned: pointsEarned,
      badgeAwarded: newBadge,
      answers: detailedAnswers
    });
    await attempt.save();

    await User.findByIdAndUpdate(userId, { $push: { attempts: attempt._id } });

    res.json({
      message: 'Quiz submitted successfully!',
      score: correctCount,
      totalQuestions: quiz.questions.length,
      pointsEarned,
      newBadge,
      levelUp,
      newLevel,
    });

  } catch (err) {
    console.error('Quiz submission error:', err.message);
    res.status(500).send('Server Error during quiz submission');
  }
});


module.exports = router;