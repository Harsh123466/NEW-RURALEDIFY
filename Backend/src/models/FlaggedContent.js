const mongoose = require('mongoose');

const FlaggedContentSchema = new mongoose.Schema({
  reporterId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  type: { type: String, enum: ['AI_CHAT', 'QUIZ_QUESTION', 'OTHER'], required: true },
  contentId: { type: String }, // ID of the specific quiz/chat message if available
  content: { type: String, required: true }, // The actual content that was flagged
  reason: { type: String, required: true },
  status: { type: String, enum: ['pending', 'resolved', 'dismissed'], default: 'pending' },
  resolvedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, // Teacher who resolved it
  resolvedAt: { type: Date },
}, { timestamps: true });

module.exports = mongoose.model('FlaggedContent', FlaggedContentSchema);