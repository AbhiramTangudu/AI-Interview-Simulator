const express = require("express");
const router = express.Router();

const protect = require("../middleware/auth");
const interviewController = require("../controllers/interview.controller");

// ==============================
// Start Interview
// ==============================
router.post(
    "/start",
    protect,
    interviewController.startInterview
);

// ==============================
// Get My Interviews
// ==============================
router.get(
    "/",
    protect,
    interviewController.getMyInterviews
);

// ==============================
// Get One Interview
// ==============================
router.get(
    "/:id",
    protect,
    interviewController.getInterview
);

// ==============================
// Submit Answer
// ==============================
router.post(
    "/:id/answer",
    protect,
    interviewController.submitAnswer
);

// ==============================
// Complete Interview
// ==============================
router.post(
    "/:id/complete",
    protect,
    interviewController.completeInterview
);

// ==============================
// Delete Interview
// ==============================
router.delete(
    "/:id",
    protect,
    interviewController.deleteInterview
);

module.exports = router;