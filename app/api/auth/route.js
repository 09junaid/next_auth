import { NextResponse } from "next/server";
import {connectDB} from "@/app/utils/db";
import { signUp } from "@/app/controllers/authController";
export async function GET() {
  return NextResponse.json({
    success: true,
    message: "This is a protected route",
  });
}
// Register route
export async function POST(req) {
  await connectDB();
  try {
    const {searchParams} = new URL(req.url);
    if(searchParams.get("signup")){
      return signUp(req);
    }
  } catch (error) {
    return NextResponse.json({success:false,message:error.message})
  }
}
