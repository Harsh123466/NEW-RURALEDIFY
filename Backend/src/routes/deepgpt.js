const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const checkRole = require('../middleware/checkRole');
const { getAiChatResponse, generateQuizWithAI } = require('../utils/aiService'); // Import AI service
const Quiz = require('../models/Quiz');
const FlaggedContent = require('../models/FlaggedContent'); // Import FlaggedContent model

// @route   POST /api/deepgpt/chat
// @desc    Interact with DeepGPT AI
// @access  Private (Student)
router.post('/chat', auth, checkRole(['student']), async (req, res) => {
  const { message } = req.body;
  if (!message || message.trim() === '') {
    return res.status(400).json({ msg: 'Message is required' });
  }

  try {
    const aiResponse = await getAiChatResponse(message, req.user.id, req.user.name, req.user.role);
    res.json({ response: aiResponse });
  } catch (err) {
    console.error("DeepGPT AI chat error:", err.message);
    res.status(500).send('AI Server Error during chat');
  }
});

// @route   POST /api/deepgpt/generate-quiz
// @desc    AI generates a quiz (teacher needs to approve)
// @access  Private (Teacher) - or a specific AI internal user
router.post('/generate-quiz', auth, checkRole(['teacher']), async (req, res) => {
  const { topic, difficulty = 'medium', language = 'English' } = req.body;
  if (!topic) {
    return res.status(400).json({ msg: 'Topic is required for quiz generation' });
  }

  try {
    const aiQuizData = await generateQuizWithAI(topic, difficulty, language);

    const newQuiz = new Quiz({
      title: aiQuizData.title,
      description: aiQuizData.description,
      category: aiQuizData.category,
      difficulty: aiQuizData.difficulty,
      language: aiQuizData.language,
      questions: aiQuizData.questions,
      status: 'pending', // Always pending for teacher review
      createdBy: req.user.id // The teacher who requested AI generation
    });

    await newQuiz.save();
    res.json({ msg: 'AI-generated quiz submitted for approval!', quiz: newQuiz });

  } catch (err) {
    console.error('AI quiz generation error:', err.message);
    res.status(500).send('Error generating quiz via AI');
  }
});

// @route   POST /api/deepgpt/flag-content
// @desc    Flag AI responses or quiz content for moderation
// @access  Private (Student/Teacher)
router.post('/flag-content', auth, async (req, res) => {
  const { type, content, reason, contentId = null } = req.body; // contentId could be quiz ID or chat message ID

  if (!type || !content || !reason) {
    return res.status(400).json({ msg: 'Type, content, and reason are required for flagging.' });
  }

  try {
    const flagged = new FlaggedContent({
      reporterId: req.user.id,
      type,
      content,
      reason,
      contentId,
      status: 'pending'
    });
    await flagged.save();
    res.status(200).json({ msg: 'Content flagged successfully for review.' });
  } catch (err) {
    console.error('Error flagging content:', err.message);
    res.status(500).send('Server Error flagging content.');
  }
});


module.exports = router;