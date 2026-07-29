const mongoose = require("mongoose");

const questionSchema = new mongoose.Schema({
    question: {
        type: String,
        required: true
    },

    answer: {
        type: String,
        default: ""
    },

    score: {
        type: Number,
        default: 0
    },

    feedback: {
        type: String,
        default: ""
    },

    idealAnswer: {
        type: String,
        default: ""
    }
});

const interviewSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        resume: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Resume",
            required: true
        },

        jobRole: {
            type: String,
            required: true
        },

        difficulty: {
            type: String,
            enum: ["Easy", "Medium", "Hard"],
            default: "Medium"
        },

        questions: [questionSchema],

        overallScore: {
            type: Number,
            default: 0
        },

        technicalScore: {
            type: Number,
            default: 0
        },

        communicationScore: {
            type: Number,
            default: 0
        },

        strengths: [
            {
                type: String
            }
        ],

        weaknesses: [
            {
                type: String
            }
        ],

        recommendation: {
            type: String,
            default: ""
        },

        summary: {
            type: String,
            default: ""
        },

        status: {
            type: String,
            enum: ["Started", "Completed"],
            default: "Started"
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Interview", interviewSchema);