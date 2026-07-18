import { sendInquiryEmail } from "@/lib/email";
import { connectDB } from "@/lib/db";
import { inquirySchema } from "@/lib/validations";
import { Inquiry } from "@/models/Inquiry";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = inquirySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    try {
      await connectDB();
      await Inquiry.create({
        ...parsed.data,
        source: "inquiry",
        status: "new",
      });
    } catch (dbError) {
      console.warn("DB unavailable, continuing with email only:", dbError);
    }

    await sendInquiryEmail(parsed.data);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Failed to submit inquiry" },
      { status: 500 }
    );
  }
}
