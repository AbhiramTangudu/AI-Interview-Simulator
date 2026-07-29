const Interview = require("../models/Interview");
const Resume = require("../models/Resume");

const {
    generateInterviewQuestions,
    evaluateAnswer,
    generateFinalReport
} = require("../services/interview.service");

// =====================================
// Start Interview
// =====================================
exports.startInterview = async (req, res, next) => {
    try {

        const { resumeId, jobRole, difficulty } = req.body;

        const resume = await Resume.findById(resumeId);

        if (!resume) {
            return res.status(404).json({
                success: false,
                message: "Resume not found."
            });
        }

        const aiResponse = await generateInterviewQuestions(
            resume.parsedText,
            jobRole,
            difficulty
        );

        const cleanedResponse = aiResponse
            .replace(/```json/g, "")
            .replace(/```/g, "")
            .trim();

        const parsed = JSON.parse(cleanedResponse);

        const interview = await Interview.create({
            user: req.user._id,
            resume: resume._id,
            jobRole,
            difficulty,
            questions: parsed.questions.map((q) => ({
                question: q
            }))
        });

        res.status(201).json({
            success: true,
            message: "Interview created successfully.",
            data: interview
        });

    } catch (error) {
        next(error);
    }
};

// =====================================
// Submit Answer
// =====================================
exports.submitAnswer = async (req, res, next) => {

    try {

        const { id } = req.params;
        const { questionIndex, answer } = req.body;

        const interview = await Interview.findOne({
            _id: id,
            user: req.user._id
        });

        if (!interview) {
            return res.status(404).json({
                success: false,
                message: "Interview not found."
            });
        }

        if (interview.status === "Completed") {
            return res.status(400).json({
                success: false,
                message: "Interview has already been completed."
            });
        }

        if (
            questionIndex < 0 ||
            questionIndex >= interview.questions.length
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid question index."
            });
        }

        const question = interview.questions[questionIndex];

        if (question.answer) {
            return res.status(400).json({
                success: false,
                message: "This question has already been answered."
            });
        }

        const aiResponse = await evaluateAnswer(
            question.question,
            answer
        );

        const cleanedResponse = aiResponse
            .replace(/```json/g, "")
            .replace(/```/g, "")
            .trim();

        const result = JSON.parse(cleanedResponse);

        question.answer = answer;
        question.score = result.score;
        question.feedback = result.feedback;
        question.idealAnswer = result.idealAnswer;

        await interview.save();

        res.status(200).json({
            success: true,
            message: "Answer evaluated successfully.",
            data: question
        });

    } catch (error) {
        next(error);
    }
};

// =====================================
// Get One Interview
// =====================================
exports.getInterview = async (req, res, next) => {

    try {

        const interview = await Interview.findOne({
            _id: req.params.id,
            user: req.user._id
        });

        if (!interview) {
            return res.status(404).json({
                success: false,
                message: "Interview not found."
            });
        }

        res.status(200).json({
            success: true,
            data: interview
        });

    } catch (error) {
        next(error);
    }
};

// =====================================
// Get My Interviews
// =====================================
exports.getMyInterviews = async (req, res, next) => {

    try {

        const interviews = await Interview.find({
            user: req.user._id
        })
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: interviews.length,
            data: interviews
        });

    } catch (error) {
        next(error);
    }
};

// =====================================
// Complete Interview
// =====================================
exports.completeInterview = async (req, res, next) => {

    try {

        const interview = await Interview.findOne({
            _id: req.params.id,
            user: req.user._id
        });

        if (!interview) {
            return res.status(404).json({
                success: false,
                message: "Interview not found."
            });
        }

        if (interview.status === "Completed") {
            return res.status(400).json({
                success: false,
                message: "Interview is already completed."
            });
        }

        const unanswered = interview.questions.some(
            (q) => !q.answer || q.answer.trim() === ""
        );

        if (unanswered) {
            return res.status(400).json({
                success: false,
                message: "Please answer all questions before completing the interview."
            });
        }

        const aiResponse = await generateFinalReport(
            interview.questions
        );

        const cleanedResponse = aiResponse
            .replace(/```json/g, "")
            .replace(/```/g, "")
            .trim();

        const report = JSON.parse(cleanedResponse);

        interview.overallScore = report.overallScore;
        interview.technicalScore = report.technicalScore;
        interview.communicationScore = report.communicationScore;
        interview.strengths = report.strengths;
        interview.weaknesses = report.weaknesses;
        interview.recommendation = report.recommendation;
        interview.summary = report.summary;
        interview.status = "Completed";

        await interview.save();

        res.status(200).json({
            success: true,
            message: "Interview completed successfully.",
            data: interview
        });

    } catch (error) {
        next(error);
    }
};

// =====================================
// Delete Interview
// =====================================
exports.deleteInterview = async (req, res, next) => {

    try {

        const interview = await Interview.findOneAndDelete({
            _id: req.params.id,
            user: req.user._id
        });

        if (!interview) {
            return res.status(404).json({
                success: false,
                message: "Interview not found."
            });
        }

        res.status(200).json({
            success: true,
            message: "Interview deleted successfully."
        });

    } catch (error) {
        next(error);
    }
};