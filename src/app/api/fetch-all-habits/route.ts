import { NextResponse } from "next/server";
import  connectToDB  from "@/lib/connectToDB";
import Habit from "@/models/habit.model";
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET;

export async function GET() {
  try {
    await connectToDB();

    const token = (await cookies()).get("token")?.value;
    if (!token) {
      return NextResponse.json(
        { success: false, message: "Unauthorized: No token provided" },
        { status: 401 }
      );
    }

    let decoded: { id: string; email: string };
    try {
      decoded = jwt.verify(token, JWT_SECRET!) as typeof decoded;
    } catch (error) {
      console.log(error)
      return NextResponse.json(
        { success: false, message: "Invalid or expired token" },
        { status: 401 }
      );
    }

    const userId = decoded.id;


    const habits = await Habit.find({user: userId});

    return NextResponse.json({
        success: true,
        data: habits,
        message: "All Habits Fetched Successfully"
    }, {status: 200})

  } catch (error) {
    console.error("[CREATE_HABIT_ERROR]", error);
    return NextResponse.json(
      { success: false, message: "Server error" },
      { status: 500 }
    );
  }
}
