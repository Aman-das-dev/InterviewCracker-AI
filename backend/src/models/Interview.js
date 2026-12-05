/**
 * Interview Model
 * Stores full mock interview sessions including Q&A and AI feedback
 */

const mongoose = require('mongoose');

const questionAnswerSchema = new mongoose.Schema({
  question: { type: String, required: true },
  questionType: {
    type: String,
    enum: ['technical', 'hr', 'behavioral', 'coding'],
    default: 'technical',
  },
  answer: { type: String, default: '' },
  score: { type: Number, min: 0, max: 10, default: 0 },
  feedback: { type: String, default: '' },
  strengths: [String],
  weaknesses: [String],
  improvementSuggestions: [String],
  idealAnswer: { type: String, default: '' },
});

const interviewSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true,
  },
  jobRole: { type: String, required: true, trim: true },
  experienceLevel: {
    type: String,
    enum: ['fresher', 'junior', 'mid', 'senior', 'lead'],
    required: true,
  },
  skills: [{ type: String, trim: true }],
  questions: [questionAnswerSchema],
  // Aggregated scores
  overallScore: { type: Number, min: 0, max: 10, default: 0 },
  technicalScore: { type: Number, min: 0, max: 10, default: 0 },
  communicationScore: { type: Number, min: 0, max: 10, default: 0 },
  problemSolvingScore: { type: Number, min: 0, max: 10, default: 0 },
  // Summary feedback
  overallFeedback: { type: String, default: '' },
  strengths: [String],
  weaknesses: [String],
  recommendations: [String],
  status: {
    type: String,
    enum: ['in-progress', 'completed'],
    default: 'in-progress',
  },
  duration: { type: Number, default: 0 }, // in minutes
}, { timestamps: true });

module.exports = mongoose.model('Interview', interviewSchema);
