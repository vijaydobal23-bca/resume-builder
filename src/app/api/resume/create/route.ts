import { getCurrentUser } from "@/lib/getCurrentUser";
import { connectDb } from "@/lib/mongodb";
import resumeModel from "@/models/resume.model";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req:NextRequest){
  try {
    await connectDb();
    const userId = await getCurrentUser();
    let newResume  = await resumeModel.create({
      user_id : userId,
      title:"",
      summary:"",
      personalInfo:{},
      workExperience:[],
      projects:[],
      education:[],
      certifications:[],
      skills:[]


    })

    return NextResponse.json({
      success:true,
      message:"Resume created sucessfully",
      data:{ resume: newResume }
    },{
      status:201
    })

  } catch (error) {
    console.log(error);
    return NextResponse.json({
      success:false,
      message:"Resume creation failed"
    },{status:500})
    
  }
}