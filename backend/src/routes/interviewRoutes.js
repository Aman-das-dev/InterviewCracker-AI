const express = require('express');
const router = express.Router();
const { generateInterview, evaluateInterview, completeInterview, getHistory, getInterviewById } = require('../controllers/interviewController');
const { protect } = require('../middleware/auth');

router.use(protect); // All interview routes require authentication

router.post('/generate', generateInterview);
router.post('/evaluate', evaluateInterview);
router.post('/complete', completeInterview);
router.get('/history', getHistory);
router.get('/:id', getInterviewById);

module.exports = router;
