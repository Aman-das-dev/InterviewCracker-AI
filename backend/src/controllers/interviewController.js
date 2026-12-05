/**
 * Interview Controller
 * Generate AI questions, evaluate answers, manage history
 */

const asyncHandler = require('express-async-handler');
const Interview = require('../models/Interview');
const User = require('../models/User');
const { generateInterviewQuestions, evaluateAnswer, generateInterviewSummary } = require('../services/geminiService');

const Resume = require('../models/Resume');

// @route   POST /api/interviews/generate
// @access  Private
const generateInterview = asyncHandler(async (req, res) => {
  const { jobRole, experienceLevel, skills } = req.body;

  if (!jobRole || !experienceLevel) {
    res.status(400);
    throw new Error('Job role and experience level are required.');
  }

  // Get latest resume context for RAG
  const latestResume = await Resume.findOne({ userId: req.user.id }).sort({ createdAt: -1 });
  const resumeContext = latestResume ? latestResume.extractedText : null;

  // Generate questions via Gemini AI
  const aiQuestions = await generateInterviewQuestions({ jobRole, experienceLevel, skills, questionCount: 10, resumeContext });

  // Create interview session in DB
  const interview = await Interview.create({
    userId: req.user.id,
    jobRole,
    experienceLevel,
    skills: Array.isArray(skills) ? skills : [skills],
    questions: aiQuestions.map(q => ({
      question: q.question,
      questionType: q.questionType || 'technical',
      idealAnswer: q.idealAnswer || '',
      answer: '',
      score: 0,
      feedback: '',
    })),
    status: 'in-progress',
  });

  res.status(201).json({ success: true, interview });
});

// @route   POST /api/interviews/evaluate
// @access  Private
const evaluateInterview = asyncHandler(async (req, res) => {
  const { interviewId, questionIndex, answer } = req.body;

  const interview = await Interview.findById(interviewId);
  if (!interview || interview.userId.toString() !== req.user.id) {
    res.status(404);
    throw new Error('Interview not found.');
  }

  const question = interview.questions[questionIndex];
  if (!question) {
    res.status(400);
    throw new Error('Question not found at the given index.');
  }

  // Evaluate via Gemini AI
  const evaluation = await evaluateAnswer({
    question: question.question,
    answer,
    jobRole: interview.jobRole,
    experienceLevel: interview.experienceLevel,
    questionType: question.questionType,
  });

  // Update question with answer and feedback
  interview.questions[questionIndex].answer = answer;
  interview.questions[questionIndex].score = evaluation.score || 0;
  interview.questions[questionIndex].feedback = evaluation.feedback || '';
  interview.questions[questionIndex].strengths = evaluation.strengths || [];
  interview.questions[questionIndex].weaknesses = evaluation.weaknesses || [];
  interview.questions[questionIndex].improvementSuggestions = evaluation.improvementSuggestions || [];
  await interview.save();

  res.json({ success: true, evaluation, question: interview.questions[questionIndex] });
});

// @route   POST /api/interviews/complete
// @access  Private
const completeInterview = asyncHandler(async (req, res) => {
  const { interviewId } = req.body;

  const interview = await Interview.findById(interviewId);
  if (!interview || interview.userId.toString() !== req.user.id) {
    res.status(404);
    throw new Error('Interview not found.');
  }

  // Calculate aggregate scores
  const answeredQuestions = interview.questions.filter(q => q.answer);
  const totalScore = answeredQuestions.reduce((sum, q) => sum + q.score, 0);
  const overallScore = answeredQuestions.length > 0
    ? parseFloat((totalScore / answeredQuestions.length).toFixed(1))
    : 0;

  // Generate summary via Gemini
  const summary = await generateInterviewSummary({
    jobRole: interview.jobRole,
    questions: answeredQuestions,
    overallScore,
  });

  // Update interview
  interview.overallScore = overallScore;
  interview.overallFeedback = summary.overallFeedback || '';
  interview.strengths = summary.strengths || [];
  interview.weaknesses = summary.weaknesses || [];
  interview.recommendations = summary.recommendations || [];
  interview.status = 'completed';
  await interview.save();

  // Update user stats
  const user = await User.findById(req.user.id);
  const allInterviews = await Interview.find({ userId: req.user.id, status: 'completed' });
  user.totalInterviews = allInterviews.length;
  user.averageScore = allInterviews.length > 0
    ? parseFloat((allInterviews.reduce((s, i) => s + i.overallScore, 0) / allInterviews.length).toFixed(1))
    : 0;
  await user.save();

  res.json({ success: true, interview });
});

// @route   GET /api/interviews/history
// @access  Private
const getHistory = asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  const [interviews, total] = await Promise.all([
    Interview.find({ userId: req.user.id })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .select('-questions.answer'), // Omit answers in list view for speed
    Interview.countDocuments({ userId: req.user.id }),
  ]);

  res.json({
    success: true,
    interviews,
    pagination: { page, limit, total, pages: Math.ceil(total / limit) },
  });
});

// @route   GET /api/interviews/:id
// @access  Private
const getInterviewById = asyncHandler(async (req, res) => {
  const interview = await Interview.findById(req.params.id);
  if (!interview || interview.userId.toString() !== req.user.id) {
    res.status(404);
    throw new Error('Interview not found.');
  }
  res.json({ success: true, interview });
});

module.exports = { generateInterview, evaluateInterview, completeInterview, getHistory, getInterviewById };
