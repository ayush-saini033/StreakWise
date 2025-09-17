import connectToDB from "@/lib/connectToDB";
import { NextRequest, NextResponse } from "next/server";
import Habit from "@/models/habit.model";
import CheckIn from "@/models/checkIn.model";

interface IHabit {
  _id: string;
  name: string;
  description?: string;
  category: string;
  frequency: "daily" | "weekly" | "monthly";
  time?: string;
  icon?: string;
  createdAt: Date;
  updatedAt: Date;
}

export async function GET(req: NextRequest) {
  try {
    await connectToDB();

    const { searchParams } = new URL(req.url);
    const userId = searchParams.get("userId");
    const habitId = searchParams.get("habitId");

    if (!userId || !habitId) {
      return NextResponse.json(
        {
          message: "Something is missing",
          success: false,
        },
        { status: 400 }
      );
    }

    const habit = (await Habit.findById(habitId).lean()) as IHabit | null;

    if (!habit) {
      return NextResponse.json(
        {
          message: "Habit not found",
          success: false,
        },
        { status: 404 }
      );
    }

    const checkIns = await CheckIn.find({ habit: habitId, user: userId })
      .sort({ date: -1 })
      .lean();

    if (checkIns.length === 0) {
      return NextResponse.json(
        {
          message: "Streak calculate suuccessfully",
          success: true,
          streak: 0,
        },
        { status: 200 }
      );
    }

    let streak = 1;

    let prevDate = new Date(checkIns[0].date);

    for (let i = 1; i < checkIns.length; i++) {
      const currentDate = new Date(checkIns[i].date);

      if (habit.frequency === "daily") {
        const diff = Math.floor(
          (prevDate.getTime() - currentDate.getTime()) / (1000 * 60 * 60 * 24)
        );

        if (diff === 1) {
          streak++;
          prevDate = currentDate;
        } else if (diff > 1) break;
      }

      if (habit.frequency === "weekly") {
        const diff = Math.floor(
          (prevDate.getTime() - currentDate.getTime()) /
            (1000 * 60 * 60 * 24 * 7)
        );
        if (diff === 1) {
          streak++;
          prevDate = currentDate;
        } else if (diff > 1) break;
      }

      if (habit.frequency === "monthly") {
        const prevMonth = prevDate.getMonth();
        const currMonth = currentDate.getMonth();
        const prevYear = prevDate.getFullYear();
        const currYear = currentDate.getFullYear();

        const isConsecutive =
          (prevYear == currYear && prevMonth - currMonth === 1) ||
          (prevYear - currYear === 1 && prevMonth === 0 && currMonth === 11);

        if (isConsecutive) {
          streak++;
          prevDate = currentDate;
        } else {
          break;
        }
      }
    }

    return NextResponse.json(
      {
        message: "Streak calculate suuccessfully",
        success: true,
        streak,
      },
      { status: 200 }
    );
  } catch (error) {
    console.log(error);
  }
}
