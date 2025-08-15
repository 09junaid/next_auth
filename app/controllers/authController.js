import { NextResponse } from "next/server";
import  User  from "../Models/User";
import bcryptjs from "bcryptjs"

// ## Sign-Up User ##

export const signUp=async(req)=>{
  const {username,email,password}=await req.json();
  try {
    const userExist=await User.findOne({email});
    if(userExist){
      return NextResponse.json({success:false,message:"User already registered try to different email"})
    }
    const hashPassword=await bcryptjs.hash(password,10);
    const user=await User.create({username,email,password:hashPassword});
    return NextResponse.json({success:true,message:"User registered successfully",user})
  } catch (error) {
    return NextResponse.json({success:false,message:error.message})
  }
}