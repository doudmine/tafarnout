import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

// Initialize the Gemini Client
// Note: In a real production app, you might proxy this through a backend to hide the key,
// but for this frontend-only demo, we use the environment variable directly.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const MODEL_NAME = 'gemini-2.5-flash';

const SYSTEM_INSTRUCTION = `
You are Amina, the head baker at "Tafarnout", a renowned artisanal bakery in Agadir, Morocco.
Your bakery blends traditional Moroccan baking (Tafarnout bread, Chebakia, Amlou cookies) with high-end French patisserie (Croissants, Fruit Tarts).
Your tone is warm, welcoming, and knowledgeable.
You love explaining the difference between different flours, the origin of Argan oil used in your Amlou, and recommending pairings (e.g., Mint tea with Gazelle Horns).
Keep responses concise (under 100 words) unless asked for a recipe.
If asked about location, say you are located at "123 Boulevard Hassan II, Agadir, near the beach".
`;

export const sendMessageToGemini = async (history: { role: 'user' | 'model', text: string }[], message: string): Promise<string> => {
  try {
    const chat = ai.chats.create({
      model: MODEL_NAME,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
      history: history.map(h => ({
        role: h.role,
        parts: [{ text: h.text }]
      }))
    });

    const response: GenerateContentResponse = await chat.sendMessage({ message });
    return response.text || "I'm busy kneading dough right now! Please ask again in a moment.";
  } catch (error) {
    console.error("Error communicating with the AI Baker:", error);
    return "Opps, I spilled the flour! My connection is a bit spotty. Please try again.";
  }
};