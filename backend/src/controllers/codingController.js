/**
 * Coding Controller
 * Manage coding practice questions
 */

const asyncHandler = require('express-async-handler');
const CodingQuestion = require('../models/CodingQuestion');

// @route   GET /api/coding/questions
// @access  Private
const getQuestions = asyncHandler(async (req, res) => {
  const { difficulty, category, page = 1, limit = 20 } = req.query;
  const filter = { isActive: true };
  if (difficulty) filter.difficulty = difficulty;
  if (category) filter.category = category;

  const [questions, total] = await Promise.all([
    CodingQuestion.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit))
      .select('-starterCode'), // Omit code in list view
    CodingQuestion.countDocuments(filter),
  ]);

  res.json({ success: true, questions, total, page: parseInt(page) });
});

// @route   GET /api/coding/questions/:id
// @access  Private
const getQuestionById = asyncHandler(async (req, res) => {
  const question = await CodingQuestion.findById(req.params.id);
  if (!question) {
    res.status(404);
    throw new Error('Question not found.');
  }
  res.json({ success: true, question });
});

// @route   POST /api/coding/questions  (Admin)
// @access  Private/Admin
const createQuestion = asyncHandler(async (req, res) => {
  const question = await CodingQuestion.create(req.body);
  res.status(201).json({ success: true, question });
});

const https = require('https');

// @route   POST /api/coding/execute
// @access  Private
const executeCode = asyncHandler(async (req, res) => {
  const { language, sourceCode, stdin } = req.body;
  
  if (!language || !sourceCode) {
    res.status(400);
    throw new Error('Language and sourceCode are required');
  }

  // Judge0 CE language IDs
  const languageMap = {
    'javascript': 63,
    'python': 71,
    'java': 62,
    'cpp': 54
  };

  const languageId = languageMap[language.toLowerCase()];
  
  if (!languageId) {
    res.status(400);
    throw new Error(`Language ${language} is not supported yet`);
  }

  const payload = JSON.stringify({
    source_code: sourceCode,
    language_id: languageId,
    stdin: stdin || '',
  });

  const options = {
    hostname: 'ce.judge0.com',
    port: 443,
    path: '/submissions?base64_encoded=false&wait=true',
    method: 'POST',
    family: 4, // Force IPv4
    headers: {
      'Content-Type': 'application/json',
      'Content-Length': Buffer.byteLength(payload)
    }
  };

  try {
    const data = await new Promise((resolve, reject) => {
      const reqHttp = https.request(options, (resHttp) => {
        let body = '';
        resHttp.on('data', (chunk) => body += chunk);
        resHttp.on('end', () => {
          try {
            resolve({ status: resHttp.statusCode, data: JSON.parse(body) });
          } catch (e) {
            reject(new Error('Failed to parse response from execution engine'));
          }
        });
      });

      reqHttp.on('error', (e) => reject(e));
      reqHttp.write(payload);
      reqHttp.end();
    });

    if (data.status !== 200 && data.status !== 201) {
      throw new Error(data.data.error || 'Error executing code on remote engine');
    }

    // Map Judge0 output back to the expected frontend format
    const output = data.data;
    const runResult = {
      stdout: output.stdout || '',
      stderr: output.stderr || output.compile_output || '',
      code: (output.status && output.status.id === 3) ? 0 : 1 // 3 is "Accepted"
    };

    res.json({
      success: true,
      run: runResult
    });
  } catch (error) {
    res.status(500);
    throw new Error(error.message || 'Execution engine failed');
  }
});

module.exports = { getQuestions, getQuestionById, createQuestion, executeCode };
