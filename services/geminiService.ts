

import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

export const generateDadTip = async (category: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Generate a unique, short, and witty tip for modern dads about ${category}. 
      It could be about parenting, a life hack, a piece of wisdom, or just a funny observation related to the category.
      The tone should be encouraging, insightful, and humorous. 
      Return only the tip as a single, clean string, without any prefixes like "Here's a tip:".`,
    });
    return response.text.trim();
  } catch (error) {
    console.error("Error generating dad tip:", error);
    return "Couldn't generate a new tip right now. Maybe the real tip was the friends we made along the way?";
  }
};

export const generateDadJoke = async (): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Generate a short, clean, family-friendly dad joke. 
      The joke should be suitable for all ages.
      Return only the joke as a single, clean string, without any prefixes like "Here's a joke:".`,
    });
    return response.text.trim();
  } catch (error) {
    console.error("Error generating dad joke:", error);
    return "My joke generator is tired. It needs to rest its circuits. Please try again in a bit!";
  }
};
