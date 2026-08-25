import { ApiResponse } from "@/types/api.types";
import { NextRequest, NextResponse } from "next/server";
import { GenerateProjectExperienceBody } from "@/types/ai.types";
import { generateAiConetent } from "@/lib/gemni";

export async function POST(req: NextRequest) {
  try {
    const body: GenerateProjectExperienceBody = await req.json();

    const { exprienceLevel, jobTitle, techStack,yearsOfExperience } = body;

    if (!exprienceLevel || !jobTitle || !techStack || !yearsOfExperience) {
      return NextResponse.json<ApiResponse>(
        {
          success: false,
          message:
            "Missing required fields in generating project description",
        },
        { status: 400 }
      );
    }

    const prompt = `
You are an expert professional resume writer and ATS optimization specialist.

Generate a professional, concise, and ATS-friendly project experience description for a resume.

Candidate Information:
- Job Title: ${jobTitle}
- Experience Level: ${exprienceLevel}
- Years of Experience: ${yearsOfExperience}
- Tech Stack: ${techStack}

Requirements:
1. Create a professional project experience description suitable for an ATS-friendly resume.
2. Tailor the description to the candidate's job title and experience level.
3. Naturally incorporate the provided technologies and relevant industry keywords.
4. Focus on the technical implementation, functionality, and purpose of the project.
5. Use strong action-oriented language such as Developed, Built, Designed, Implemented, or Integrated where appropriate.
6. Highlight relevant technical skills and contributions.
7. Do not invent project features, technologies, achievements, metrics, users, or business results that were not provided.
8. Avoid generic phrases, buzzwords, clichés, and unnecessary personal information.
9. Keep the description concise, ideally 2-4 sentences.
10. Make the description professional, impactful, and easy for ATS systems to understand.
11. Return ONLY the final project experience description.

Generate the project description now.
`;

    const description = await generateAiConetent(prompt);

    return NextResponse.json<ApiResponse>(
      {
        success: true,
        message: "Project description generated successfully",
        data: { description },
      },
      { status: 200 }
    );
  } catch (error) {
    console.log("Error in generating project description API", error);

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