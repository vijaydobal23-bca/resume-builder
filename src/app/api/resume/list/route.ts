import { getCurrentUser } from "@/lib/getCurrentUser";
import { connectDb } from "@/lib/mongodb";
import resumeModel from "@/models/resume.model";
import { ApiResponse } from "@/types/api.types";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    await connectDb();
    const userId = await getCurrentUser();

    if (!userId) {
      return NextResponse.json<ApiResponse>(
        { success: false, message: "User not found" },
        { status: 404 },
      );
    }

    const resumes = await resumeModel
      .find({ user_id: userId })
      .select("_id title summary updatedAt createdAt")
      .sort({ updatedAt: -1 });

    return NextResponse.json<ApiResponse>(
      {
        success: true,
        message: "Resumes fetched successfully",
        data: { resumes },
      },
      { status: 200 },
    );
  } catch (error) {
    console.log("Error fetching resumes:", error);
    return NextResponse.json<ApiResponse>(
      { success: false, message: "Internal server error" },
      { status: 500 },
    );
  }
}
