const { Schema, model } = require('mongoose');
const { str, owner } = require('./fields');

const schema = new Schema({
  ...owner,
  title: str(80, 'Placement Resume'),
  template: { type: String, enum: ['classic', 'modern', 'minimal'], default: 'classic' },
  fullName: str(80), headline: str(120), email: str(120), phone: str(30), location: str(80),
  linkedin: str(200), github: str(200), portfolio: str(200), summary: str(1200),
  skills: [str(40)],
  education: [{ _id: false, school: str(120), degree: str(120), year: str(40), score: str(40) }],
  experience: [{ _id: false, role: str(100), company: str(100), period: str(50), details: str(600) }],
  projects: [{ _id: false, name: str(100), tech: str(120), link: str(200), details: str(600) }],
  achievements: [str(220)]
}, { timestamps: true });
schema.index({ ownerId: 1, itemId: 1 }, { unique: true });

module.exports = model('Resume', schema);
