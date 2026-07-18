import { requireAdmin } from "@/lib/admin-api";
import { connectDB } from "@/lib/db";
import { Testimonial } from "@/models/Content";
import { NextResponse } from "next/server";

export async function GET() {
  const { error } = await requireAdmin();
  if (error) return error;

  try {
    await connectDB();
    const items = await Testimonial.find().sort({ createdAt: -1 });
    return NextResponse.json({ items });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Failed to load" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  const { error } = await requireAdmin();
  if (error) return error;

  try {
    const body = await req.json();
    await connectDB();
    const item = await Testimonial.create({
      name: body.name,
      role: body.role || "",
      rating: Math.min(5, Math.max(1, Number(body.rating) || 5)),
      comment: body.comment || "",
      image: body.image || "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80",
      active: body.active !== false,
    });
    return NextResponse.json({ item }, { status: 201 });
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
    if (data.rating !== undefined) {
      data.rating = Math.min(5, Math.max(1, Number(data.rating) || 5));
    }
    const item = await Testimonial.findByIdAndUpdate(id, data, { new: true });
    return NextResponse.json({ item });
  } catch (e) {
    console.error(e);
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
    await Testimonial.findByIdAndDelete(id);
    return NextResponse.json({ success: true });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Delete failed" }, { status: 500 });
  }
}
