import { setAuthCookie, signToken } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { loginSchema } from "@/lib/validations";
import { User } from "@/models/User";
import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 400 });
    }

    const { email, password } = parsed.data;

    // Fallback admin from env when DB user not seeded
    const envEmail = process.env.ADMIN_EMAIL || "admin@asjobplacement.com";
    const envPassword = process.env.ADMIN_PASSWORD || "Admin@123456";

    let user = null;

    try {
      await connectDB();
      user = await User.findOne({ email: email.toLowerCase() });
      if (user) {
        const valid = await bcrypt.compare(password, user.password);
        if (!valid) {
          return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
        }
      }
    } catch {
      // DB not available — allow env fallback
    }

    if (!user) {
      if (email.toLowerCase() !== envEmail.toLowerCase() || password !== envPassword) {
        return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
      }
      const token = await signToken({
        id: "env-admin",
        email: envEmail,
        name: "Admin",
        role: "admin",
      });
      await setAuthCookie(token);
      return NextResponse.json({
        success: true,
        user: { email: envEmail, name: "Admin", role: "admin" },
      });
    }

    const token = await signToken({
      id: String(user._id),
      email: user.email,
      name: user.name,
      role: user.role,
    });
    await setAuthCookie(token);

    return NextResponse.json({
      success: true,
      user: { email: user.email, name: user.name, role: user.role },
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Login failed" }, { status: 500 });
  }
}
