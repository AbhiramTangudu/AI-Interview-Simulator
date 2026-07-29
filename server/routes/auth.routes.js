const express = require('express');
const authController = require('../controllers/auth.controller');
const protect = require('../middleware/auth');

const router = express.Router();

// 1) Public Authentication Routes
router.post('/register', authController.register);
router.post('/login', authController.login);
router.post('/refresh', authController.refreshToken);
router.post('/logout', authController.logout);

// 2) Protected Authentication Routes
router.get('/profile', protect, authController.getProfile);

module.exports = router;
