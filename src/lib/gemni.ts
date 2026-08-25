import { ChatGoogleGenerativeAI } from "@langchain/google-genai";

const model = new ChatGoogleGenerativeAI({
  model: "gemini-3.6-flash",
  apiKey: process.env.GOOGLE_API_KEY,
});

export async function generateAiConetent(prompt: string) {
  const response = await model.invoke(prompt);
  return response.content as string;
}

