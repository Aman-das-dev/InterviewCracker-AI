/**
 * Resume Model
 * Stores uploaded resumes and AI-generated ATS analysis results
 */

const mongoose = require('mongoose');

const resumeSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true,
  },
  fileName: { type: String, required: true },
  fileUrl: { type: String, required: true },
  extractedText: { type: String, default: '' },
  atsScore: { type: Number, min: 0, max: 100, default: 0 },
  // AI analysis results
  strengths: [String],
  missingKeywords: [String],
  suggestions: [String],
  skillsFound: [String],
  experienceSummary: { type: String, default: '' },
  feedbackReport: { type: String, default: '' },
  // Targeted role
  targetRole: { type: String, default: '' },
}, { timestamps: true });

module.exports = mongoose.model('Resume', resumeSchema);
