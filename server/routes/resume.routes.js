const express = require('express');
const protect = require('../middleware/auth');
const upload = require('../middleware/upload');
const resumeController = require('../controllers/resume.controller');

const router = express.Router();

// Upload Resume
router.post(
    '/upload',
    protect,
    upload.single('resume'),
    resumeController.uploadResume
);

// Get Resume By ID
router.get(
    '/:id',
    protect,
    resumeController.getResumeById
);

module.exports = router;