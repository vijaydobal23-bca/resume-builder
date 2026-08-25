import { ApiResponse } from "@/types/api.types";
import { NextRequest,NextResponse } from "next/server";
import {generateSummaryBody,GenerateSkillsBody} from "@/types/ai.types";
import { generateAiConetent } from "@/lib/gemni";



export async function POST(req :NextRequest){
  try {

    const body : generateSummaryBody = await req.json();
    
    const {experienceLevel , skills ,jobTitle} = body;

    if(!experienceLevel || !skills || !jobTitle){
      return NextResponse.json<ApiResponse>({
        success:false,
        message:"Missing required fields",
      },{status:400});
    }

    const prompt = `
You are an expert professional resume writer and ATS optimization specialist.

Generate a professional, concise, and ATS-friendly resume summary based on the candidate's information below.

Candidate Information:
- Job Title: ${jobTitle}
- Experience Level: ${experienceLevel}
- Skills: ${skills.join(", ")}

Requirements:
1. Write a 3-5 sentence professional resume summary.
2. Tailor the summary specifically to the target job title and experience level.
3. Naturally incorporate the most relevant skills and industry keywords.
4. Use strong action-oriented and professional language.
5. Make it ATS-friendly by using standard industry terminology and relevant keywords.
6. Highlight the candidate's technical strengths, value, and professional capabilities.
7. Do not invent work experience, achievements, certifications, education, or technologies that were not provided.
8. Avoid generic phrases, buzzwords, clichés, and unnecessary personal information.
9. Keep the summary concise, impactful, and suitable for the top section of a modern resume.
10. Do not use bullet points, headings, markdown, or explanations.
11. Return ONLY the final resume summary.

Generate the resume summary now.
`;
    const summary = await generateAiConetent(prompt);
    return NextResponse.json<ApiResponse>({
      success:true,
      message:"Summary generated successfully",
      data:{summary},
    },{status:200})

  } catch (error) {
    console.log(`error in gnerating summary api`,error);
    return NextResponse.json<ApiResponse>({
      success:false,
      message:"Internal server error",
      error:{error},
    },{status:500});
  }
}