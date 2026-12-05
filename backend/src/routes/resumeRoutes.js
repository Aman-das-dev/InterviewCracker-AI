const express = require('express');
const router = express.Router();
const { uploadResume, getResumeHistory, getResumeById } = require('../controllers/resumeController');
const { protect } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.use(protect);

router.post('/upload', upload.single('resume'), uploadResume);
router.get('/history', getResumeHistory);
router.get('/:id', getResumeById);

module.exports = router;
