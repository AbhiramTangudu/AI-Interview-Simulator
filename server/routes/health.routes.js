const express = require('express');
const healthController = require('../controllers/health.controller');

const router = express.Router();

// Maps GET /api/health to the controller method
router.get('/', healthController.getHealthStatus);

module.exports = router;
