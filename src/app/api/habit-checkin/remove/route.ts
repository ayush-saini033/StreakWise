import { NextResponse } from "next/server";
import connectToDB from "@/lib/connectToDB";
import CheckIn from "@/models/checkIn.model";

export async function DELETE(request: Request) {
  try {
    await connectToDB();

    const { habitId, userId} = await request.json();

    if (!habitId || !userId) {
      return NextResponse.json(
        { success: false, message: "Missing required fields" },
        { status: 400 }
      );
    }

    const deletedCheckIn = await CheckIn.findOneAndDelete(
      { habit: habitId, user: userId },
      { sort: { date: -1 } }
    );


    if (!deletedCheckIn) {
      return NextResponse.json(
        { success: false, message: "Check-in not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { success: true, message: "Check-in removed", data: deletedCheckIn },
      { status: 200 }
    );
  } catch (error) {
    console.error("[CHECKIN_DELETE_ERROR]", error);
    return NextResponse.json(
      { success: false, message: "Server error" },
      { status: 500 }
    );
  }
}
