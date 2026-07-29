const ai = require("../config/gemini");

// =======================================
// Generate Interview Questions
// =======================================
exports.generateInterviewQuestions = async (
    resumeText,
    jobRole,
    difficulty
) => {

    const prompt = `
You are an expert technical interviewer.

Generate EXACTLY 10 interview questions.

Candidate Resume:
${resumeText}

Job Role:
${jobRole}

Difficulty:
${difficulty}

Rules:
- Questions must be based on the resume.
- Questions must match the job role.
- Difficulty should be ${difficulty}.
- Return ONLY valid JSON.

Format:

{
  "questions":[
    "Question 1",
    "Question 2",
    "Question 3",
    "Question 4",
    "Question 5",
    "Question 6",
    "Question 7",
    "Question 8",
    "Question 9",
    "Question 10"
  ]
}
`;

    const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt
    });

    return response.text;
};

// =======================================
// Evaluate Answer
// =======================================
exports.evaluateAnswer = async (
    question,
    answer
) => {

    const prompt = `
You are an experienced technical interviewer.

Evaluate the candidate's answer.

Interview Question:
${question}

Candidate Answer:
${answer}

Scoring Guide:

10 = Perfect answer

8-9 = Very good answer

6-7 = Good answer

4-5 = Average answer

2-3 = Poor answer

0-1 = Incorrect answer

Return ONLY valid JSON.

{
    "score":0,
    "feedback":"",
    "idealAnswer":""
}
`;

    const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt
    });

    return response.text;
};

// =======================================
// Generate Final Report
// =======================================
exports.generateFinalReport = async (questions) => {

    const prompt = `
You are an experienced technical interviewer.

Below are all interview questions with answers.

${JSON.stringify(questions, null, 2)}

Generate a final interview report.

Return ONLY valid JSON.

{
    "overallScore":85,
    "technicalScore":84,
    "communicationScore":81,

    "strengths":[
        "Strong backend skills",
        "Good database knowledge"
    ],

    "weaknesses":[
        "Needs system design practice",
        "Improve communication"
    ],

    "recommendation":"Recommended",

    "summary":"Overall candidate performed well..."
}
`;

    const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt
    });

    return response.text;
};