const express = require('express');
const router = express.Router();
const { getQuestions, getQuestionById, createQuestion, executeCode } = require('../controllers/codingController');
const { protect, adminOnly } = require('../middleware/auth');

router.get('/questions', protect, getQuestions);
router.get('/questions/:id', protect, getQuestionById);
router.post('/questions', protect, adminOnly, createQuestion);
router.post('/execute', protect, executeCode);

module.exports = router;
