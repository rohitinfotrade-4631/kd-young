import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { getDb, getGalleryItems } from "@/lib/db";

export async function GET() {
  return NextResponse.json(getGalleryItems());
}

export async function POST(req: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = (await req.json()) as {
    title: string;
    category: string;
    media_type?: "image" | "video";
    media_url: string;
    thumbnail_url?: string;
    is_featured?: number;
  };
  const res = getDb()
    .prepare(
      `INSERT INTO gallery_items (title, category, media_type, media_url, thumbnail_url, is_featured, sort_order)
       VALUES (?, ?, ?, ?, ?, ?, 0)`
    )
    .run(
      body.title,
      body.category || "Food",
      body.media_type || "image",
      body.media_url,
      body.thumbnail_url || body.media_url,
      body.is_featured ? 1 : 0
    );
  return NextResponse.json({ id: res.lastInsertRowid, ok: true });
}
