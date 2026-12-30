const { Schema, model } = require('mongoose');
const { str, owner } = require('./fields');

const schema = new Schema({
  ...owner,
  title: str(100, 'Untitled Project'),
  status: { type: String, enum: ['idea', 'in_progress', 'completed', 'deployed'], default: 'idea' },
  difficulty: { type: String, enum: ['beginner', 'intermediate', 'advanced'], default: 'intermediate' },
  tech: str(200), summary: str(600), githubUrl: str(200), demoUrl: str(200), notes: str(1000),
  checklist: [str(20)]
}, { timestamps: true });
schema.index({ ownerId: 1, itemId: 1 }, { unique: true });

module.exports = model('Project', schema);
