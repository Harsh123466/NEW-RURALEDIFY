const mongoose = require('mongoose');

const AttemptSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  quizId: { type: mongoose.Schema.Types.ObjectId, ref: 'Quiz', required: true },
  score: { type: Number, required: true }, // Number of correct questions
  totalQuestions: { type: Number, required: true },
  pointsEarned: { type: Number, default: 0 },
  badgeAwarded: { type: String }, // If a badge was earned in this attempt
  answers: [{ // Store student's chosen answer for each question
    questionId: { type: mongoose.Schema.Types.ObjectId, required: true },
    chosenAnswer: { type: String },
    isCorrect: { type: Boolean, required: true }
  }],
}, { timestamps: true });

module.exports = mongoose.model('Attempt', AttemptSchema);