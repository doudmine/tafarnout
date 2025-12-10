import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

// Get API key from environment variable
const API_KEY = process.env.API_KEY || process.env.GEMINI_API_KEY;

// Lazily initialize the Gemini Client only when needed and API key is available
let ai: GoogleGenAI | null = null;

const getAI = (): GoogleGenAI | null => {
  if (!API_KEY) {
    return null;
  }
  if (!ai) {
    ai = new GoogleGenAI({ apiKey: API_KEY });
  }
  return ai;
};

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
  const aiClient = getAI();
  
  if (!aiClient) {
    return "I'm currently unavailable. The bakery chat assistant requires an API key to be configured. Please contact the shop directly!";
  }
  
  try {
    const chat = aiClient.chats.create({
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
    return "Oops, I spilled the flour! My connection is a bit spotty. Please try again.";
  }
};