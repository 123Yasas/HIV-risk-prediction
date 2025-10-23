
import { GoogleGenAI, Type } from "@google/genai";
import { Prediction, RiskLevel } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

const schema = {
  type: Type.OBJECT,
  properties: {
    riskLevel: {
      type: Type.STRING,
      description: "The predicted risk level. Must be one of: 'Low', 'Moderate', 'High', 'Very High'.",
      enum: Object.values(RiskLevel),
    },
    riskScore: {
      type: Type.NUMBER,
      description: "A numerical score from 0.0 to 1.0 representing the risk, where 1.0 is the highest risk.",
    },
    explanation: {
      type: Type.STRING,
      description: "A brief, clear explanation for the risk assessment, highlighting the key factors.",
    },
    highlightedInput: {
      type: Type.STRING,
      description: "A formatted string summarizing the key input factors that influenced the prediction, like 'Age = 35; Gender = 'male'; Reason = 'blood transfusion';'",
    },
  },
  required: ["riskLevel", "riskScore", "explanation", "highlightedInput"],
};

export async function predictHivRisk(userInfo: string): Promise<Prediction> {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: { parts: [{ text: userInfo }] },
      config: {
        systemInstruction: `You are an AI medical assistant specializing in HIV risk assessment. Analyze the provided patient information based on factors like age, gender, reason for testing (e.g., blood transfusion, unprotected sex), and medical history. Your goal is to provide a risk level, a numerical score, a brief explanation, and a summary of the input. IMPORTANT: Your response MUST be a valid JSON object adhering to the provided schema. Do not include any markdown formatting like \`\`\`json. Your entire output must be the raw JSON object.`,
        responseMimeType: 'application/json',
        responseSchema: schema,
      },
    });

    const jsonText = response.text.trim();
    const parsedJson = JSON.parse(jsonText);
    
    // Validate the parsed object against the Prediction interface
    if (
      !Object.values(RiskLevel).includes(parsedJson.riskLevel) ||
      typeof parsedJson.riskScore !== 'number' ||
      typeof parsedJson.explanation !== 'string' ||
      typeof parsedJson.highlightedInput !== 'string'
    ) {
      throw new Error("API returned data in an unexpected format.");
    }

    return parsedJson as Prediction;

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    if (error instanceof Error && error.message.includes('JSON')) {
        throw new Error("Failed to get a valid prediction from the AI. Please try rephrasing your input.");
    }
    throw new Error("An error occurred while trying to assess the risk. Please try again.");
  }
}
