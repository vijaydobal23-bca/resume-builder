import { generateToken } from "@/lib/jwt";
import { connectDb } from "@/lib/mongodb";
import userModel from "@/models/user.model";
import { ApiResponse } from "@/types/api.types";
import { RegisterBody } from "@/types/user.types";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    await connectDb();
    let body: RegisterBody = await req.json();
    let { name, email, mobile, password } = body;
    if (!name || !email || !password) {
      return NextResponse.json<ApiResponse>(
        {
          success: false,
          message: "All fields are required",
        },
        {
          status: 400,
        },
      );
    }

    let isExisted = await userModel.findOne({
      email,
    });

    if (isExisted) {
      return NextResponse.json<ApiResponse>(
        {
          success: false,
          message: "user already exist",
        },
        {
          status: 409,
        },
      );
    }

    let newUser = await userModel.create({
      name,
      email,
      password,
      mobile,
    });

    let token = generateToken({userId : newUser._id.toString()})
    let response = NextResponse.json<ApiResponse>({
      success: true,
      message: "User registered successfully",
      data: {
        user: {
          _id: newUser._id,
          name: newUser.name,
          email: newUser.email,
        },
      },
    }, { status: 201 });

    response.cookies.set("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 60 * 60,
      path: "/",
    });
    return response;

    
  } catch (error) {
    console.log("error in register", error);
    return NextResponse.json<ApiResponse>({
      success: false,
      message: "Something went wrong",
    }, { status: 500 });
  }
}
