import { sendContactEmail } from "@/lib/email";
import { connectDB } from "@/lib/db";
import { contactSchema } from "@/lib/validations";
import { Inquiry } from "@/models/Inquiry";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    try {
      await connectDB();
      await Inquiry.create({
        name: parsed.data.name,
        email: parsed.data.email,
        phone: parsed.data.phone,
        message: `${parsed.data.subject}\n\n${parsed.data.message}`,
        source: "contact",
        status: "new",
      });
    } catch (dbError) {
      console.warn("DB unavailable, continuing with email only:", dbError);
    }

    await sendContactEmail(parsed.data);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Failed to send message" },
      { status: 500 }
    );
  }
}
