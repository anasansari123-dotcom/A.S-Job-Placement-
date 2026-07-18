import { getSession } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import {
  CountryDoc,
  Faq,
  ServiceDoc,
  Testimonial,
} from "@/models/Content";
import { Inquiry } from "@/models/Inquiry";
import { NextResponse } from "next/server";

export async function GET() {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await connectDB();
    const [
      inquiries,
      unreadInquiries,
      services,
      testimonials,
      faqs,
      countries,
    ] = await Promise.all([
      Inquiry.countDocuments(),
      Inquiry.countDocuments({ status: "new" }),
      ServiceDoc.countDocuments(),
      Testimonial.countDocuments(),
      Faq.countDocuments(),
      CountryDoc.countDocuments(),
    ]);

    return NextResponse.json({
      inquiries,
      unreadInquiries,
      services,
      testimonials,
      faqs,
      countries,
    });
  } catch {
    return NextResponse.json({
      inquiries: 0,
      unreadInquiries: 0,
      services: 13,
      testimonials: 5,
      faqs: 8,
      countries: 10,
    });
  }
}
