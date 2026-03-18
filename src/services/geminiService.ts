import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export const getSurveillanceInsights = async (alertData: any) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Analyze the following border surveillance alerts and provide a brief strategic summary and recommendation for the commanding officer:
      ${JSON.stringify(alertData)}`,
      config: {
        systemInstruction: "You are a senior border security analyst. Provide concise, professional, and actionable insights.",
      },
    });
    return response.text;
  } catch (error) {
    console.error("Error getting insights:", error);
    return "Unable to generate AI insights at this time.";
  }
};
