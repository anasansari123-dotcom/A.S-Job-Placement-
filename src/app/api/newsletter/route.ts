import { connectDB } from "@/lib/db";
import { newsletterSchema } from "@/lib/validations";
import { Newsletter } from "@/models/Newsletter";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = newsletterSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid email" },
        { status: 400 }
      );
    }

    try {
      await connectDB();
      await Newsletter.findOneAndUpdate(
        { email: parsed.data.email },
        { email: parsed.data.email, active: true },
        { upsert: true, new: true }
      );
    } catch (dbError) {
      console.warn("DB unavailable for newsletter:", dbError);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Failed to subscribe" },
      { status: 500 }
    );
  }
}
