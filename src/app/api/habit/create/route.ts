import { NextRequest, NextResponse } from "next/server";
import  connectToDB  from "@/lib/connectToDB";
import Habit from "@/models/habit.model";
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET;

export async function POST(req: NextRequest) {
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

    const body = await req.json();

    const { name, description, category, frequency, time, icon } = body;
console.log(name, description, category, frequency, time, icon);
    if (!name || !category || !frequency) {
      return NextResponse.json(
        {
          success: false,
          message: "Name, category, and frequency are required",
        },
        { status: 400 }
      );
    }

    const newHabit = await Habit.create({
      user: userId,
      name,
      description,
      category,
      frequency,
      time,
      icon,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Habit created successfully",
        habit: newHabit,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("[CREATE_HABIT_ERROR]", error);
    return NextResponse.json(
      { success: false, message: "Server error" },
      { status: 500 }
    );
  }
}
