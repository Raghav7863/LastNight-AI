const { GoogleGenAI, Type } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

async function geminiAI(prompt) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash", // ✅ FIXED MODEL

      contents: prompt,

      config: {
        temperature: 0.2,
        maxOutputTokens: 2500,

        responseMimeType: "application/json",

        responseSchema: {
          type: Type.OBJECT,

          properties: {
            title: { type: Type.STRING },
            summary: { type: Type.STRING },

            sections: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  heading: { type: Type.STRING },
                  content: { type: Type.STRING }
                },
                required: ["heading", "content"]
              }
            },

            questions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  question: { type: Type.STRING },
                  answer: { type: Type.STRING }
                },
                required: ["question", "answer"]
              }
            },

            diagrams: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  type: { type: Type.STRING },
                  title: { type: Type.STRING },
                  mermaid: { type: Type.STRING }
                },
                required: ["type", "title", "mermaid"]
              }
            }
          },

          required: [
            "title",
            "summary",
            "sections",
            "questions",
            "diagrams"
          ]
        }
      }
    });

    // ✅ THIS is correct for structured response
    const data = response?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!data) {
      throw new Error("Empty response from Gemini");
    }

    // safe parse
    return JSON.parse(data);

  } catch (error) {
    console.log("Gemini Error:", error);
    throw new Error("Failed to generate notes");
  }
}

module.exports = geminiAI;