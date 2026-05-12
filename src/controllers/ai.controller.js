const geminiAI = require("../services/gemini");
const notesTemplate = require("../templates/notesTemplate");
const generatePDF = require("../services/pdf.service");

async function generateNotes(req, res) {

    try {

        const {
            topic,
            course,
            type,
            includeQuestions,
            includeDiagrams
        } = req.body;

        // Validation
        if (!topic || !course || !type) {

            return res.status(400).json({
                success: false,
                message: "Topic, course and type are required"
            });
        }

        // Prompt
        const prompt = `
Generate ${type} notes for:

Topic: ${topic}
Course: ${course}

STRICT RULES:
- Return ONLY valid JSON
- No markdown
- Maximum 6 sections
- Maximum 4 questions
- Maximum 2 diagrams
- Keep explanations concise
- Academic tone only

${includeQuestions ? `
- Include important questions with answers
` : `
- questions: []
`}

${includeDiagrams ? `
- Include useful diagrams
` : `
- diagrams: []
`}
`;

        // AI RESPONSE
        const data = await geminiAI(prompt);

        // Sanitization
        function sanitizeText(text) {

            if (!text) return "";

            return text
                .replace(/[✨🚀📚💻🧠🌟]/g, "")
                .replace(/\s+/g, " ")
                .trim();
        }

        data.title = sanitizeText(data.title);

        if (data.summary) {
            data.summary = sanitizeText(data.summary);
        }

        // Generate HTML
        const html = notesTemplate(data);

        // Generate PDF
        const pdfBuffer = await generatePDF(html);

        // Send PDF
        res.set({
            "Content-Type": "application/pdf",
            "Content-Disposition": `attachment; filename="${data.title}.pdf"`
        });

        return res.send(pdfBuffer);

    } catch (error) {

        console.log(error);

        return res.status(500).json({
            success: false,
            message: error.message || "Internal Server Error"
        });
    }
}

module.exports = {
    generateNotes
};