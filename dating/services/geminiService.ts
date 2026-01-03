
import { GoogleGenAI, Type } from "@google/genai";
import { Profile } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function generateIcebreaker(userProfile: Profile, matchProfile: Profile) {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Generate a respectful, thoughtful icebreaker for a serious dating app. 
      The user is interested in ${userProfile.interests.join(', ')}. 
      The match, ${matchProfile.name}, is interested in ${matchProfile.interests.join(', ')} and their bio says: "${matchProfile.bio}".
      Provide 3 different suggestions.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            suggestions: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          }
        }
      }
    });

    const data = JSON.parse(response.text);
    return data.suggestions as string[];
  } catch (error) {
    console.error("Error generating icebreaker:", error);
    return [
      "I see you're into " + matchProfile.interests[0] + ", I'd love to hear more about that!",
      "Your bio really resonated with me, especially the part about " + matchProfile.interests[1] + ".",
      "Hi " + matchProfile.name + ", what's the most meaningful thing you've done lately?"
    ];
  }
}
