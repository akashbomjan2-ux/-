
import { GoogleGenAI } from "@google/genai";

export const getFinancialAdvice = async (balance: number, transactions: any[]) => {
  // Always create a new instance with the current process.env.API_KEY
  const apiKey = process.env.API_KEY;
  if (!apiKey) return "बचत गर्दै जानुहोस्!";

  const ai = new GoogleGenAI({ apiKey });

  const prompt = `Act as a helpful Nepali financial advisor for a Women's Cooperative.
    Current Balance: रु ${balance}
    Recent Transactions: ${JSON.stringify(transactions.slice(0, 3))}
    
    Provide a very short, 1-sentence supportive tip for saving or financial growth. 
    Write in Nepali (Devanagari).`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: "You are 'Mahila Bachhat AI'. Be extremely brief, encouraging, and professional.",
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "तपाईको बचत नै तपाईको शक्ति हो!";
  }
};
