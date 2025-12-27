
import { GoogleGenAI } from "@google/genai";
import { MessageType } from "../types";

export const generateSMSTemplate = async (type: MessageType, context: string): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `
        Create a clear, direct, and professional SMS message template.
        Type: ${type}
        Context: ${context}
        
        Constraints:
        - Under 160 characters.
        - Use placeholders like {{name}}, {{code}}, or {{link}}.
        - Professional and calm tone.
        - Output ONLY the message text.
      `,
    });

    return response.text?.trim() || "System Update: Action required on your account.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return `Your ${type} code is 882190. Please do not share this code.`;
  }
};

export const analyzeDeliveryFailure = async (logDetails: string): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Identify one specific technical reason for this SMS delivery failure in plain, professional English (max 15 words). Context: ${logDetails}`,
    });
    return response.text?.trim() || "Network timeout at local carrier gateway.";
  } catch (error) {
    return "Handshake failure with primary provider node.";
  }
};
