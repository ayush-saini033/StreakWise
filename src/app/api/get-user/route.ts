import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import User from "@/models/user.model";
import connectToDB from "@/lib/connectToDB";
const JWT_SECRET = process.env.JWT_SECRET 

export async function GET() {
  try {
    await connectToDB();
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;
    console.log(token)
    if (!token) {
      return Response.json(
        { message: "Unauthorized: No token found", success: false },
        { status: 401 }
      );
    }

    const decoded = jwt.verify(token, JWT_SECRET!) as {
      id: string;
      email: string;
    };

    const { id } = decoded;

    console.log(id)

    const existUser = await User.findById(id);

    return Response.json({
        success: true,
        message: "User fetched successfully",
        user: existUser
    }, {status: 200});
  } catch (error) {
    console.error("JWT error:", error);

    return Response.json(
      { message: "Invalid or expired token", success: false },
      { status: 401 }
    );
  }
}
