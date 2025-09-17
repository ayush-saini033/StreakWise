import connectToDB from "@/lib/connectToDB";
import { NextRequest, NextResponse } from "next/server";
import Habit, { IHabit } from "@/models/habit.model";
import CheckIn from "@/models/checkIn.model";

export async function GET(req: NextRequest) {
  try {
    await connectToDB();

    const { searchParams } = new URL(req.url);
    const userId = searchParams.get("userId");

    if (!userId) {
      return NextResponse.json(
        { message: "Missing userId", success: false },
        { status: 400 }
      );
    }

    // Get all habits for this user
    const habits = await Habit.find({ user: userId }).lean<
      IHabit[]
    >();

    if (!habits || habits.length === 0) {
      return NextResponse.json(
        { message: "No habits found", success: false, data: [] },
        { status: 404 }
      );
    }

    const results: { habitId: string; streak: number }[] = [];

    for (const habit of habits) {
      const checkIns = await CheckIn.find({ habit: habit._id, user: userId })
        .sort({ date: -1 })
        .lean();

      if (!checkIns.length) {
        results.push({ habitId: habit._id.toString(), streak: 0 });
        continue;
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
            (prevYear === currYear && prevMonth - currMonth === 1) ||
            (prevYear - currYear === 1 && prevMonth === 0 && currMonth === 11);

          if (isConsecutive) {
            streak++;
            prevDate = currentDate;
          } else break;
        }
      }

      results.push({ habitId: habit._id.toString(), streak });
    }

    return NextResponse.json({ success: true, data: results });
  } catch (error) {
    console.error("Error calculating streaks:", error);
    return NextResponse.json(
      { message: "Internal Server Error", success: false },
      { status: 500 }
    );
  }
}
