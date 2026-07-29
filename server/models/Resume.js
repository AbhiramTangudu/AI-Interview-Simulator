const mongoose = require('mongoose');

const resumeSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true
        },

        originalFileName: {
            type: String,
            required: true
        },

        cloudinaryUrl: {
            type: String,
            required: true
        },

        publicId: {
            type: String,
            required: true
        },

        parsedText: {
            type: String,
            default: ''
        },

        atsScore: {
            type: Number,
            default: 0
        },

        technicalSkills: {
            type: [String],
            default: []
        },

        softSkills: {
            type: [String],
            default: []
        },

        strengths: {
            type: [String],
            default: []
        },

        weaknesses: {
            type: [String],
            default: []
        },

        missingKeywords: {
            type: [String],
            default: []
        },

        suggestions: {
            type: [String],
            default: []
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model('Resume', resumeSchema);