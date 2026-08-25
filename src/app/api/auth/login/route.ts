import { generateToken } from "@/lib/jwt";
import { connectDb } from "@/lib/mongodb";
import userModel from "@/models/user.model";
import { ApiResponse } from "@/types/api.types";
import { IUser, LoginBody } from "@/types/user.types";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    await connectDb();
    let body: LoginBody = await req.json();

    let {  email,  password } = body;
    if ( !email || !password) {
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

    if (!isExisted) {
      return NextResponse.json<ApiResponse>(
        {
          success: false,
          message: "Invalid credentials",
        },
        {
          status: 401,
        },
      );
    }
    let matchPass = isExisted.comparePass(password);

    if (!matchPass) {
      return NextResponse.json<ApiResponse>({
        success: false,
        message: "Invalid credentials",
      }, { status: 401 });
    }


    let token = generateToken({userId : isExisted._id.toString()})
    let response = NextResponse.json<ApiResponse>({
      success: true,
      message: "Login successful",
      data: {
        user: {
          _id: isExisted._id,
          name: isExisted.name,
          email: isExisted.email,
        },
      },
    }, { status: 200 });

    response.cookies.set("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 60 * 60,
      path: "/",
    });
    return response;

    
  } catch (error) {
    console.log("error in login", error);
    return NextResponse.json<ApiResponse>({
      success: false,
      message: "Something went wrong",
    }, { status: 500 });
  }
}
