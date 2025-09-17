import { NextRequest, NextResponse } from "next/server";
import connectToDB from "@/lib/connectToDB";
import CheckIn from "@/models/checkIn.model";
import mongoose from "mongoose";

export async function GET(request: NextRequest) {
  try {
    await connectToDB();

    // Extract query parameters
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get("userId");


    if (!userId) {
      return NextResponse.json(
        { message: "Missing or invalid parameters" },
        { status: 400 }
      );
    }

    const startOfToday = new Date();
    startOfToday.setHours(0, 0, 0, 0);

    const endOfToday = new Date();
    endOfToday.setHours(23, 59, 59, 999);

    const todayCheckIns = await CheckIn.find({
      user: new mongoose.Types.ObjectId(userId),
      date: { $gte: startOfToday, $lte: endOfToday },
    });

    console.log(todayCheckIns)

    return NextResponse.json({
        success: true,
        message: "We find you logs",
        data: todayCheckIns
    });
  } catch (error) {
    console.error("Error in GET /api/habit-checkin/status:", error);
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}
