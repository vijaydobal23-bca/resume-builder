import { ApiResponse } from "@/types/api.types";
import { NextRequest,NextResponse } from "next/server";
import {generateSummaryBody,GenerateSkillsBody} from "@/types/ai.types";
import { generateAiConetent } from "@/lib/gemni";



export async function POST(req :NextRequest){
  try {

    const body : GenerateSkillsBody = await req.json();
    
    const {exprienceLevel ,jobTitle} = body;

    if(!exprienceLevel || !jobTitle){
      return NextResponse.json<ApiResponse>({
        success:false,
        message:"Missing required fields in generating skills",
      },{status:400});
    }

    const prompt = `
You are an expert professional resume writer and ATS optimization specialist.

Generate a professional, concise, and ATS-friendly resume summary based on the candidate's information below.

Candidate Information:
- Job Title: ${jobTitle}
- Experience Level: ${exprienceLevel}

Requirements:
1. Suggest 5 hard skills and 5 soft skills for the candidate.
2. Tailor the skills specifically to the target job title and experience level.
3. Naturally incorporate the most relevant skills and industry keywords.
4. Make it ATS-friendly by using standard industry terminology and relevant keywords.
5. Highlight the candidate's technical strengths, value, and professional capabilities.
6. Do not invent work experience, achievements, certifications, education, or technologies that were not provided.
7. Avoid generic phrases, buzzwords, clichés, and unnecessary personal information.
8. Return ONLY the final resume summary.

Generate the skills now.
`;
    const skills = await generateAiConetent(prompt);
    return NextResponse.json<ApiResponse>({
      success:true,
      message:"skills generated successfully",
      data:{skills},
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