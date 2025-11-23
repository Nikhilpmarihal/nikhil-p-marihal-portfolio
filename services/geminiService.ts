import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { getSystemInstruction } from '../constants';

const apiKey = process.env.API_KEY || '';
let ai: GoogleGenAI | null = null;

if (apiKey) {
  ai = new GoogleGenAI({ apiKey });
}

export const streamMessageToGemini = async function* (message: string, history: {role: string, parts: {text: string}[]}[] = []) {
  if (!ai) {
    console.warn("API Key not found. AI features disabled.");
    yield "I'm sorry, but I haven't been configured with an API key yet. Please reach out to Nikhil directly via LinkedIn!";
    return;
  }

  try {
    // We will use a fresh chat session for simplicity in this portfolio context, 
    // incorporating the system instruction.
    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: getSystemInstruction(),
      },
      history: history.map(h => ({
        role: h.role,
        parts: h.parts
      }))
    });

    const result = await chat.sendMessageStream({ message });
    
    for await (const chunk of result) {
      const c = chunk as GenerateContentResponse;
      if (c.text) {
        yield c.text;
      }
    }
  } catch (error) {
    console.error("Error communicating with Gemini:", error);
    yield "I seem to be having trouble connecting to my brain right now. Please try again later.";
  }
};