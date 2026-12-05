const express = require('express');
const router = express.Router();
const { processAudioChunk, processVision } = require('../controllers/copilotController');

router.post('/audio', processAudioChunk);
router.post('/vision', processVision);

module.exports = router;
