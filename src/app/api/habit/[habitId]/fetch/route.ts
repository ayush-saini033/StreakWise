
import { NextResponse } from "next/server";
import connectToDB from "@/lib/connectToDB";
import Habit from "@/models/habit.model";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ habitId: string }> }
) {
  try {
    await connectToDB();

    const { habitId } = await params;

    const habit = await Habit.findById(habitId);

    if (!habit) {
      return NextResponse.json(
        { success: false, message: "Habit not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        data: habit,
        message: "Habit fetched successfully",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("[GET_HABIT_ERROR]", error);
    return NextResponse.json(
      { success: false, message: "Server error" },
      { status: 500 }
    );
  }
}
