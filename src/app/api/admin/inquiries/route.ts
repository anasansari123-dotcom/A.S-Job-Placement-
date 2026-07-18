import { requireAdmin } from "@/lib/admin-api";
import { connectDB } from "@/lib/db";
import { Inquiry } from "@/models/Inquiry";
import { NextResponse } from "next/server";

export async function GET() {
  const { error } = await requireAdmin();
  if (error) return error;

  try {
    await connectDB();
    const inquiries = await Inquiry.find().sort({ createdAt: -1 }).limit(200);
    return NextResponse.json({ inquiries });
  } catch {
    return NextResponse.json({ inquiries: [] });
  }
}

export async function POST(req: Request) {
  const { error } = await requireAdmin();
  if (error) return error;

  try {
    const body = await req.json();
    await connectDB();
    const inquiry = await Inquiry.create({
      name: body.name,
      email: body.email,
      phone: body.phone,
      service: body.service || "",
      country: body.country || "",
      message: body.message || "",
      status: body.status || "new",
      source: body.source || "inquiry",
    });
    return NextResponse.json({ inquiry }, { status: 201 });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Create failed" }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  const { error } = await requireAdmin();
  if (error) return error;

  try {
    const body = await req.json();
    const { id, ...data } = body;
    if (!id) return NextResponse.json({ error: "ID required" }, { status: 400 });
    await connectDB();
    const inquiry = await Inquiry.findByIdAndUpdate(id, data, { new: true });
    return NextResponse.json({ inquiry });
  } catch {
    return NextResponse.json({ error: "Update failed" }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  const { error } = await requireAdmin();
  if (error) return error;

  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) return NextResponse.json({ error: "ID required" }, { status: 400 });
    await connectDB();
    await Inquiry.findByIdAndDelete(id);
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Delete failed" }, { status: 500 });
  }
}
