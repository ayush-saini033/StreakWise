
import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";
import User from "@/models/user.model";
import connectToDB from "@/lib/connectToDB";

const JWT_SECRET = process.env.JWT_SECRET!;

export async function GET() {
  try {
    await connectToDB();

    const token = (await cookies()).get("token")?.value;

    if (!token) {
      return NextResponse.json(
        { message: "Not authenticated", success: false },
        { status: 401 }
      );
    }

    const decoded = jwt.verify(token, JWT_SECRET) as { id: string };

    const user = await User.findById(decoded.id).select("-password");

    if (!user) {
      return NextResponse.json(
        { message: "User not found", success: false },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { message: "Authenticated", success: true, user },
      { status: 200 }
    );
  } catch (error) {
    console.error("Auth check error:", error);

    return NextResponse.json(
      { message: "Invalid token", success: false },
      { status: 401 }
    );
  }
}
