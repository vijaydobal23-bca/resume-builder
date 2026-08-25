import { ApiResponse } from "@/types/api.types";
import { NextRequest, NextResponse } from "next/server";
import { GenerateExperienceDescriptionBody } from "@/types/ai.types";
import { generateAiConetent } from "@/lib/gemni";

export async function POST(req: NextRequest) {
  try {
    const body: GenerateExperienceDescriptionBody = await req.json();

    const { exprienceLevel, jobRole, yearsOfExperience, techStack } = body;

    if (!exprienceLevel || !jobRole || !yearsOfExperience || !techStack) {
      return NextResponse.json<ApiResponse>(
        {
          success: false,
          message:
            "Missing required fields in generating experience description",
        },
        { status: 400 }
      );
    }

    const prompt = `
You are an expert professional resume writer and ATS optimization specialist.

Generate professional, concise, and ATS-friendly work experience bullet points for a resume.

Candidate Information:
- Job Role: ${jobRole}
- Experience Level: ${exprienceLevel}
- Years of Experience: ${yearsOfExperience}
- Tech Stack: ${Array.isArray(techStack) ? techStack.join(", ") : techStack}

Requirements:
1. Generate 3-5 professional work experience bullet points.
2. Tailor the experience to the candidate's job role and experience level.
3. Focus on the candidate's technical contributions and responsibilities.
4. Naturally incorporate the provided technologies and relevant ATS keywords.
5. Use strong action verbs such as Developed, Built, Designed, Implemented, Integrated, Optimized, and Deployed.
6. Explain how the technologies were used.
7. Highlight relevant technical implementation and problem-solving.
8. Do not invent technologies, responsibilities, achievements, metrics, users, or business results.
9. Avoid generic phrases, buzzwords, and clichés.
10. Keep each bullet point concise and resume-ready.
11. Return ONLY the experience bullet points.

Generate the experience description now.
`;

    const experience = await generateAiConetent(prompt);

    return NextResponse.json<ApiResponse>(
      {
        success: true,
        message: "Experience description generated successfully",
        data: {
          experience,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.log("Error in generating experience description API", error);

    return NextResponse.json<ApiResponse>(
      {
        success: false,
        message: "Internal server error",
        error: { error },
      },
      { status: 500 }
    );
  }
}