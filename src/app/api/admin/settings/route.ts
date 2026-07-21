import { requireAdmin } from "@/lib/admin-api";
import { connectDB } from "@/lib/db";
import { Settings } from "@/models/Content";
import { NextResponse } from "next/server";

const SITE_KEY = "site";

const defaults = {
  name: "AS JOB PLACEMENT & FINANCE",
  tagline: "Your Career, Our Support",
  phone: "+91 9027898507",
  email: "placementasjob@gmail.com",
  address: "Mapple Complex, Office No.11, Ansari Road, Muzaffarnagar, Uttar Pradesh 251002",
  workingHours: "Mon – Sat: 10:00 AM – 7:00 PM",
  facebook: "https://www.facebook.com/share/1EeKmsyxB6/",
  instagram: "https://www.instagram.com/a_s_visa_consultancy",
  linkedin:
    "https://www.linkedin.com/in/as-job-placement-visa-advisor-bba686423",
  youtube: "",
  metaTitle: "AS JOB PLACEMENT & FINANCE | Visa, Passport & Work Permit",
  metaDescription:
    "Trusted Visa Assistance, Passport Services, Work Permits and Immigration Consultation.",
};

export async function GET() {
  const { error } = await requireAdmin();
  if (error) return error;

  try {
    await connectDB();
    let doc = await Settings.findOne({ key: SITE_KEY });
    if (!doc) {
      doc = await Settings.create({ key: SITE_KEY, value: defaults });
    }
    return NextResponse.json({ settings: { ...defaults, ...doc.value } });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ settings: defaults });
  }
}

export async function PUT(req: Request) {
  const { error } = await requireAdmin();
  if (error) return error;

  try {
    const body = await req.json();
    await connectDB();
    const doc = await Settings.findOneAndUpdate(
      { key: SITE_KEY },
      { key: SITE_KEY, value: { ...defaults, ...body } },
      { upsert: true, new: true }
    );
    return NextResponse.json({ settings: doc.value });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Update failed" }, { status: 500 });
  }
}
