import { ApiResponse } from "@/types/api.types";
import { NextRequest,NextResponse } from "next/server";
import {ImproveContentBody} from "@/types/ai.types";
import { generateAiConetent } from "@/lib/gemni";



export async function POST(req: NextRequest) {
  try {
    const body: ImproveContentBody = await req.json();

    const { content } = body;

    if (!content) {
      return NextResponse.json<ApiResponse>({
        success:false,
        message:"Missing required fields",
      },{status:400});
    }

    const prompt = `
You are an expert professional resume writer and ATS optimization specialist.

Rewrite the following content to make it more professional, concise, and ATS-friendly for a resume.

Content to Improve:
"""
${content}
"""

Requirements:
1. Rewrite the content to make it more professional, concise, and ATS-friendly.
2. Use strong action verbs and impactful language.
3. Make it ATS-friendly by using standard industry terminology and relevant keywords.
4. Highlight the candidate's technical strengths, value, and professional capabilities.
5. Do not invent work experience, achievements, certifications, education, or technologies that were not provided.
6. Avoid generic phrases, buzzwords, clichés, and unnecessary personal information.
7. Keep the summary concise, impactful, and suitable for the top section of a modern resume.
8. Do not use bullet points, headings, markdown, or explanations.
9. Return ONLY the final resume summary.

Generate the resume summary now.
`;
    const summary = await generateAiConetent(prompt);
    return NextResponse.json<ApiResponse>({
      success:true,
      message:"Summary generated successfully",
      data:{summary},
    },{status:200});

  } catch (error) {
    console.log(`error in gnerating summary api`,error);
    return NextResponse.json<ApiResponse>({
      success:false,
      message:"Internal server error",
      error:{error},
    },{status:500});
  }
}