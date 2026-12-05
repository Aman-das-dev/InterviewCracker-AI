/**
 * Company Model
 * Stores company-specific interview preparation data
 */

const mongoose = require('mongoose');

const companySchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true, trim: true },
  slug: { type: String, required: true, unique: true, lowercase: true },
  logo: { type: String, default: '' },
  description: { type: String, default: '' },
  category: {
    type: String,
    enum: ['MNC', 'Product', 'Service', 'Startup'],
    default: 'MNC',
  },
  // Interview process steps
  process: [{
    step: Number,
    title: String,
    description: String,
    duration: String,
  }],
  // Frequently asked questions
  questions: [{
    question: String,
    category: { type: String, enum: ['technical', 'hr', 'behavioral', 'aptitude'] },
    difficulty: { type: String, enum: ['easy', 'medium', 'hard'] },
    answer: String,
  }],
  // Preparation tips
  tips: [String],
  // Key skills required
  requiredSkills: [String],
  avgPackage: { type: String, default: '' },
  difficulty: {
    type: String,
    enum: ['Easy', 'Medium', 'Hard', 'Very Hard'],
    default: 'Medium',
  },
}, { timestamps: true });

module.exports = mongoose.model('Company', companySchema);
