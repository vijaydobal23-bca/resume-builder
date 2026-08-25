import { ApiResponse } from "@/types/api.types";
import { NextRequest, NextResponse } from "next/server";
import { GenerateAtsScoreBody } from "@/types/ai.types";
import { generateAiConetent } from "@/lib/gemni";

export async function POST(req: NextRequest) {
  try {
    const body: GenerateAtsScoreBody = await req.json();
    const { resumeText } = body;
    if (!resumeText) {
      return NextResponse.json<ApiResponse>(
        {
          success: false,
          message: "Missing required fields",
        },
        { status: 400 },
      );
    }

    const prompt = `
You are an expert ATS (Applicant Tracking System) optimization specialist and resume analyst. 

Your task is to evaluate the provided resume content and determine its effectiveness in passing through modern ATS software. 

You must analyze:
1. Keyword Matching: Identify the core skills, technologies, job titles, and qualifications required for the role and check if they are present in the resume.
2. Formatting: Assess if the resume formatting is ATS-friendly (plain text, standard headings, no tables/columns/special characters that might confuse the parser).
3. Completeness: Check if all essential resume sections are included (Summary, Experience, Education, Skills).
4. Clarity & Professionalism: Evaluate the clarity of the content and the usage of professional action verbs and industry-standard terminology.

Provide a detailed analysis with the following output structure:

1. **ATS Match Score**: A percentage score indicating the overall compatibility with ATS systems.
2. **Strengths**: What the resume does well in terms of ATS optimization.
3. **Areas for Improvement**: Specific sections or content that need enhancement.
4. **Recommended Keywords**: Additional keywords to include based on the job requirements.
5. **Formatting Recommendations**: Any suggestions to improve ATS compatibility.

Output ONLY the complete analysis in JSON format (without markdown formatting), ready to be parsed.
`;

    const atsScore: any = await generateAiConetent(prompt);
    return NextResponse.json<ApiResponse>(
      {
        success: true,
        message: "ATS score generated successfully",
        data: { atsScore },
      },
      { status: 200 },
    );
  } catch (error) {
    console.log(`error in gnerating ats score api`, error);
    return NextResponse.json<ApiResponse>(
      {
        success: false,
        message: "Internal server error",
        error: { error },
      },
      { status: 500 },
    );
  }
}
