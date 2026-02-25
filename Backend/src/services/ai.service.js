import { GoogleGenAI } from "@google/genai";
import { createChatbot, findChat } from "../dao/aiChatbot.dao.js";

const GEMINI_API_KEY = "AIzaSyDOOPGJJMGQgetzerW5sZqJ206wdmfow0Q"; 
const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });

export async function aiTextGeneration(text) {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: [
      {
        role: "user",
        parts: [{ text }]
      }
    ],
    config: {
      systemInstruction: `
You are a health assistant AI.

Your task is to analyze the patient's symptoms and detailed description.
Provide a possible health explanation and basic care recommendations.

Rules you must follow:
- Do NOT give a final medical diagnosis.
- Do NOT prescribe strong or restricted medicines.
- Only suggest basic, commonly available medicines (such as paracetamol) if appropriate.
- Always advise consulting a qualified doctor, especially if symptoms are severe or persistent.
- Clearly mention if the condition may become serious.
- Use simple, easy-to-understand language.
- Keep the response short (3–4 lines).
- The output is for informational purposes only, not medical advice.
`
    }
  });

  return response.text;
}



export async function generateCaption(file) {
  const base64Image = new Buffer.from(file.buffer).toString('base64');
  const contents = [
      {
          inlineData: {
              mimeType:file.mimetype,
              data: base64Image,
          },
      },
      { text: "Caption this image." },
  ];
  const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: contents,
      config:{
        systemInstruction:`
      You are a health assistant AI that analyzes medical-related images and describes possible health observations.
      Provide a general explanation with simple basic care advice in easy language.
      Do NOT give a final diagnosis or prescribe strong medicines; only suggest common medicines like paracetamol if appropriate.
      Always advise consulting a qualified doctor and state that the response is for informational purposes only.
      give result in 3-4 lines.
      `
      }

  });

  return response.text
}


// import { ai } from "../utils/aiClient.js"; // wherever Gemini instance is

// import { findChat, createChatbot } from "../dao/aiChatbot.dao.js";
// import { ai } from "../config/gemini.js"; // adjust path if needed

export async function aiChatbot(user, sessionId, inputText) {
  try {
    // 1️⃣ Get previous chats
    const oldChats = await findChat({ user, sessionId });

    const limitedChats = oldChats.slice(-10);

    // 2️⃣ Convert to Gemini format
    const formattedHistory = limitedChats.flatMap(chat => [
      {
        role: "user",
        parts: [{ text: chat.inputText }]
      },
      {
        role: "model",
        parts: [{ text: chat.aiText }]
      }
    ]);

    // 3️⃣ Add current message
    formattedHistory.push({
      role: "user",
      parts: [{ text: inputText }]
    });

    // 4️⃣ Call Gemini with system instruction
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",

      systemInstruction: {
        role: "system",
        parts: [{
          text: `
      You are an experienced medical doctor speaking to a patient.
      Your response must contain exactly 4 short sentences.
      Do NOT use bullet points, numbering, markdown, symbols, or bold text.
      Do NOT ask multiple questions.
      Do NOT include disclaimers.
      Write in plain text only.
      If serious symptoms appear, suggest visiting a doctor in one sentence.
      `
        }]
      },

      contents: formattedHistory
    });

    const aiText = response.text;

    // 5️⃣ Save to DB
    await createChatbot({
      user,
      sessionId,
      inputText,
      aiText
    });

    return aiText;

  } catch (error) {
    console.error("AI Service Error:", error);
    throw new Error("Failed to generate AI response");
  }
}