import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import OpenAI from "openai";

// Initialize AI Clients
const genAI = process.env.GOOGLE_GENERATIVE_AI_KEY ? new GoogleGenerativeAI(process.env.GOOGLE_GENERATIVE_AI_KEY) : null;
const openai = process.env.OPENAI_API_KEY ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY }) : null;

/**
 * ADVANCED PROMPT ENHANCEMENT PIPELINE (GEMINI NANO POWERED)
 * Uses AI reasoning to understand and expand the user vision.
 */
async function getEnhancedPrompt(userPrompt: string): Promise<string> {
  if (genAI) {
    try {
      const model = genAI.getGenerativeModel({ model: "gemini-pro" });
      const prompt = `You are the ImagineX AI Enhancement engine. 
      Analyze this user prompt: "${userPrompt}".
      If the prompt is simple (e.g. "cow"), create a realistic, detailed description in a natural environment.
      If the prompt has styling (e.g. "cyberpunk"), expand it into a cinematic masterpiece description.
      Output ONLY the enhanced prompt string. No extra text.`;
      
      const result = await model.generateContent(prompt);
      const response = await result.response;
      return response.text();
    } catch (e) {
      console.error("Gemini Error:", e);
    }
  }

  // Fallback Logic (Same as before but neutral by default)
  const lowercase = userPrompt.toLowerCase();
  let style = "realistic photography";
  if (lowercase.includes("cyberpunk")) style = "cyberpunk aesthetic";
  if (lowercase.includes("fantasy")) style = "epic fantasy";
  
  return `${style}: ${userPrompt}. Natural lighting, highly detailed, professional quality.`;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const userPrompt = searchParams.get("prompt") || "Vision";

  // STEP 1-3: Advanced Reasoning with Gemini
  const enhancedPrompt = await getEnhancedPrompt(userPrompt);
  console.log(`[ImagineX] Enhanced Prompt: ${enhancedPrompt}`);

  // STEP 4: Generation (OpenAI / Gemini / Fallback)
  if (openai) {
    try {
      const response = await openai.images.generate({
        model: "dall-e-3",
        prompt: enhancedPrompt,
        n: 1,
        size: "1024x1024",
      });
      const url = response.data[0].url;
      return NextResponse.json({ images: Array(5).fill(url), enhancedPrompt });
    } catch (e) {}
  }

  // STEP 5: Reliable Visual Reference Simulation (LoremFlickr)
  const searchKeywords = userPrompt.split(" ").filter(w => w.length > 3).join(",") || userPrompt;
  const fallbackImages = [
    `https://loremflickr.com/800/800/${searchKeywords}?lock=101`,
    `https://loremflickr.com/800/800/${searchKeywords}?lock=202`,
    `https://loremflickr.com/800/800/${searchKeywords}?lock=303`,
    `https://loremflickr.com/800/800/${searchKeywords}?lock=404`,
    `https://loremflickr.com/800/800/${searchKeywords}?lock=505`,
  ];

  return NextResponse.json({ 
    images: fallbackImages,
    enhancedPrompt,
    simulated: true 
  });
}
