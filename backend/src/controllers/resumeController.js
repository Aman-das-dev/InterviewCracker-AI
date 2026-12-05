/**
 * Resume Controller
 * Upload PDF, parse text, run AI analysis
 */

const asyncHandler = require('express-async-handler');
const path = require('path');
const fs = require('fs');
const pdfParse = require('pdf-parse');
const Resume = require('../models/Resume');
const { analyzeResume } = require('../services/geminiService');

// @route   POST /api/resume/upload
// @access  Private
const uploadResume = asyncHandler(async (req, res) => {
  if (!req.file) {
    res.status(400);
    throw new Error('No file uploaded. Please upload a PDF file.');
  }

  const { targetRole = 'Software Engineer' } = req.body;
  const filePath = req.file.path;
  const fileUrl = `/uploads/${req.file.filename}`;

  // Extract text from PDF
  let extractedText = '';
  try {
    const dataBuffer = fs.readFileSync(filePath);
    const pdfData = await pdfParse(dataBuffer);
    extractedText = pdfData.text;
  } catch (parseError) {
    console.error('PDF parse error:', parseError.message);
    extractedText = 'Unable to extract text from this PDF. Please ensure it is a text-based PDF.';
  }

  // Run AI analysis
  const aiAnalysis = await analyzeResume({ resumeText: extractedText, targetRole });

  // Save to DB
  const resume = await Resume.create({
    userId: req.user.id,
    fileName: req.file.originalname,
    fileUrl,
    extractedText: extractedText.substring(0, 5000), // Store first 5000 chars
    atsScore: aiAnalysis.atsScore || 0,
    strengths: aiAnalysis.strengths || [],
    missingKeywords: aiAnalysis.missingKeywords || [],
    suggestions: aiAnalysis.suggestions || [],
    skillsFound: aiAnalysis.skillsFound || [],
    experienceSummary: aiAnalysis.experienceSummary || '',
    feedbackReport: aiAnalysis.feedbackReport || '',
    targetRole,
  });

  res.status(201).json({ success: true, resume });
});

// @route   GET /api/resume/history
// @access  Private
const getResumeHistory = asyncHandler(async (req, res) => {
  const resumes = await Resume.find({ userId: req.user.id })
    .sort({ createdAt: -1 })
    .select('-extractedText'); // Don't return full text in list
  res.json({ success: true, resumes });
});

// @route   GET /api/resume/:id
// @access  Private
const getResumeById = asyncHandler(async (req, res) => {
  const resume = await Resume.findById(req.params.id);
  if (!resume || resume.userId.toString() !== req.user.id) {
    res.status(404);
    throw new Error('Resume not found.');
  }
  res.json({ success: true, resume });
});

module.exports = { uploadResume, getResumeHistory, getResumeById };
