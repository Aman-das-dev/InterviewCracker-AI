/**
 * Mentor Controller
 * AI Career Mentor chatbot powered by Gemini
 */

const asyncHandler = require('express-async-handler');
const { mentorChat } = require('../services/geminiService');

// @route   POST /api/mentor/chat
// @access  Private
const chat = asyncHandler(async (req, res) => {
  const { message, history } = req.body;

  if (!message || message.trim().length === 0) {
    res.status(400);
    throw new Error('Message cannot be empty.');
  }

  const userContext = {
    name: req.user.name,
    totalInterviews: req.user.totalInterviews,
    averageScore: req.user.averageScore,
  };

  const response = await mentorChat({ message, history: history || [], userContext });

  res.json({ success: true, response, timestamp: new Date() });
});

module.exports = { chat };
