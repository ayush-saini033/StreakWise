import { NextResponse } from "next/server";
import connectToDB from "@/lib/connectToDB";
import Habit from "@/models/habit.model";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ habitId: string }> }
) {
  try {
    await connectToDB();

    const body = await request.json();

    const { habitId } = await params;

    const updatedHabit = await Habit.findByIdAndUpdate(
      habitId,
      { ...body },
      { new: true, runValidators: true }
    );

    if (!updatedHabit) {
      return NextResponse.json(
        { success: false, message: "Habit not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        data: updatedHabit,
        message: "Habit updated successfully",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("[PATCH_HABIT_ERROR]", error);
    return NextResponse.json(
      { success: false, message: "Server error" },
      { status: 500 }
    );
  }
}
