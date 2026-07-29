require("dotenv").config();

const ai = require("./config/gemini");

async function testGemini() {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-3.6-flash",
            contents: "Reply with only: Gemini connection successful!"
        });

        console.log(response.text);
    } catch (error) {
        console.error("Gemini Error:", error);
    }
}

testGemini();