const { Schema, model } = require('mongoose');
const { str } = require('./fields');

const User = model('User', new Schema({
  name: str(60, 'Student'),
  email: { type: String, required: true, unique: true, lowercase: true, trim: true, maxlength: 120 },
  passwordHash: { type: String, required: true },
  year: { type: Number, min: 1, max: 4, default: 1 },
  targetRole: str(80),
  completedMilestones: { type: [String], default: [] },
  isNew_: { type: Boolean, default: true }
}, { timestamps: true }));


module.exports = User;
