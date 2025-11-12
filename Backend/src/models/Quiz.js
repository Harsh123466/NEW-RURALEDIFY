const mongoose = require('mongoose');

const QuizSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, default: '' },
  category: { type: String, required: true }, // e.g., 'Math', 'Science', 'History'
  difficulty: { type: String, enum: ['easy', 'medium', 'hard'], default: 'medium' },
  language: { type: String, default: 'English' }, // e.g., 'English', 'Hindi', 'Marathi'
  questions: [{
    questionText: { type: String, required: true },
    options: [{ type: String }],
    correctAnswer: { type: String, required: true }, // Text of the correct option
    points: { type: Number, default: 10 } // Points for this specific question
  }],
  status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' }, // For teacher approval
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, // Teacher or AI (if AI creates, this could be null or a special AI user ID)
}, { timestamps: true });

module.exports = mongoose.model('Quiz', QuizSchema);