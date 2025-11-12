const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true }, // Hashed password
  role: { type: String, enum: ['student', 'teacher', 'admin'], default: 'student' },
  points: { type: Number, default: 0 },
  level: { type: Number, default: 1 },
  badges: [{ type: String }], // Array of badge names/IDs
  attempts: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Attempt' }], // Link to user's attempts
  lastActive: { type: Date, default: Date.now }, // For activity tracking
}, { timestamps: true }); // Mongoose adds createdAt and updatedAt

module.exports = mongoose.model('User', UserSchema);