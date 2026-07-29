const Resume = require('../models/Resume');
const cloudinary = require('../config/cloudinary');
const fs = require('fs');
const pdfParse = require('pdf-parse');
const { analyzeResume } = require('../services/gemini.service');

exports.uploadResume = async (req, res, next) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: 'Please upload a PDF resume.'
            });
        }

        // Upload PDF to Cloudinary
        const result = await cloudinary.uploader.upload(req.file.path, {
            folder: 'spirit-ai/resumes',
            resource_type: 'raw'
        });

        // Read PDF and extract text
        const pdfBuffer = fs.readFileSync(req.file.path);
        const pdfData = await pdfParse(pdfBuffer);

        // Analyze resume using Gemini
        const aiResponse = await analyzeResume(pdfData.text);

        // Remove markdown if Gemini wraps JSON in ```json
        const cleanedResponse = aiResponse
            .replace(/```json/g, '')
            .replace(/```/g, '')
            .trim();

        const analysis = JSON.parse(cleanedResponse);

        // Delete local file
        fs.unlinkSync(req.file.path);

        // Save to MongoDB
        const resume = await Resume.create({
            user: req.user._id,
            originalFileName: req.file.originalname,
            cloudinaryUrl: result.secure_url,
            publicId: result.public_id,
            parsedText: pdfData.text,

            atsScore: analysis.atsScore,
            technicalSkills: analysis.technicalSkills,
            softSkills: analysis.softSkills,
            strengths: analysis.strengths,
            weaknesses: analysis.weaknesses,
            missingKeywords: analysis.missingKeywords,
            suggestions: analysis.suggestions
        });

        res.status(201).json({
            success: true,
            message: 'Resume uploaded and analyzed successfully.',
            data: resume
        });

    } catch (error) {
        next(error);
    }
};

// Get Resume By ID
exports.getResumeById = async (req, res, next) => {
    try {
        const resume = await Resume.findById(req.params.id);

        if (!resume) {
            return res.status(404).json({
                success: false,
                message: 'Resume not found.'
            });
        }

        res.status(200).json({
            success: true,
            data: resume
        });

    } catch (error) {
        next(error);
    }
};