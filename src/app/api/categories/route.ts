import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { getCategories, getDb } from "@/lib/db";

export async function GET() {
  return NextResponse.json(getCategories(false));
}

export async function POST(req: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = (await req.json()) as {
    name: string;
    description?: string;
    sort_order?: number;
  };
  const slug = body.name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
  const res = getDb()
    .prepare(
      "INSERT INTO categories (slug, name, description, sort_order, is_active) VALUES (?, ?, ?, ?, 1)"
    )
    .run(slug, body.name, body.description || "", Number(body.sort_order || 99));
  return NextResponse.json({ id: res.lastInsertRowid, ok: true });
}
