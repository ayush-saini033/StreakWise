import { NextResponse } from "next/server";
import connectToDB from "@/lib/connectToDB";
import Habit from "@/models/habit.model";

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ habitId: string }> }
) {
  try {
    await connectToDB();

    const {habitId} = await params

    const deletedHabit = await Habit.findByIdAndDelete(habitId);

    if (!deletedHabit) {
      return NextResponse.json(
        { success: false, message: "Habit not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Habit deleted successfully",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("[DELETE_HABIT_ERROR]", error);
    return NextResponse.json(
      { success: false, message: "Server error" },
      { status: 500 }
    );
  }
}
