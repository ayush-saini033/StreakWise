/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextResponse } from "next/server";
import connectToDB from "@/lib/connectToDB";
import CheckIn from "@/models/checkIn.model";

export async function POST(request: Request) {
  try {
    await connectToDB();

    const { habitId, userId, date } = await request.json();

    console.log(habitId, userId, date);

    if (!habitId || !userId) {
      return NextResponse.json(
        { success: false, message: "Missing required fields" },
        { status: 400 }
      );
    }

    const checkIn = await CheckIn.create({
      habit: habitId,
      user: userId,
      date: new Date(date),
    });

    return NextResponse.json(
      { success: true, message: "Check-in added", data: checkIn },
      { status: 201 }
    );
  } catch (error: any) {
    if (error.code === 11000) {
      return NextResponse.json(
        { success: false, message: "Check-in already exists for this date" },
        { status: 409 }
      );
    }

    console.error("[CHECKIN_ADD_ERROR]", error);
    return NextResponse.json(
      { success: false, message: "Server error" },
      { status: 500 }
    );
  }
}
