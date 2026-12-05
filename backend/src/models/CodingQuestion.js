/**
 * CodingQuestion Model
 * Stores coding practice problems with test cases
 */

const mongoose = require('mongoose');

const codingQuestionSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  difficulty: {
    type: String,
    enum: ['Easy', 'Medium', 'Hard'],
    required: true,
  },
  category: {
    type: String,
    enum: ['Arrays', 'Strings', 'Trees', 'Graphs', 'DP', 'Sorting', 'Searching', 'Math', 'Other'],
    default: 'Other',
  },
  tags: [String],
  sampleInput: { type: String, default: '' },
  sampleOutput: { type: String, default: '' },
  explanation: { type: String, default: '' },
  constraints: { type: String, default: '' },
  starterCode: {
    javascript: { type: String, default: '' },
    python: { type: String, default: '' },
    java: { type: String, default: '' },
  },
  companies: [String], // Which companies ask this
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

module.exports = mongoose.model('CodingQuestion', codingQuestionSchema);
