import { requireAdmin, slugify } from "@/lib/admin-api";
import { connectDB } from "@/lib/db";
import { CountryDoc } from "@/models/Content";
import { NextResponse } from "next/server";

export async function GET() {
  const { error } = await requireAdmin();
  if (error) return error;

  try {
    await connectDB();
    const items = await CountryDoc.find().sort({ order: 1, createdAt: -1 });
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
    const slug = body.slug?.trim() || slugify(body.name || "country");
    const item = await CountryDoc.create({
      slug,
      name: body.name,
      code: (body.code || "").toLowerCase(),
      description: body.description || "",
      image: body.image || "",
      active: body.active !== false,
      order: Number(body.order) || 0,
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
    if (data.name && !data.slug) data.slug = slugify(data.name);
    if (data.code) data.code = String(data.code).toLowerCase();
    if (data.order !== undefined) data.order = Number(data.order);
    const item = await CountryDoc.findByIdAndUpdate(id, data, { new: true });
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
    await CountryDoc.findByIdAndDelete(id);
    return NextResponse.json({ success: true });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Delete failed" }, { status: 500 });
  }
}
