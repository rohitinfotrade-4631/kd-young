import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { getDb, getSiteSettings } from "@/lib/db";

export async function GET() {
  return NextResponse.json(getSiteSettings());
}

export async function PUT(req: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const updates = (await req.json()) as Record<string, string>;
    const db = getDb();
    const upsert = db.prepare(
      "INSERT INTO site_settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value"
    );
    for (const [key, val] of Object.entries(updates)) {
      upsert.run(key, String(val ?? ""));
    }
    return NextResponse.json(getSiteSettings());
  } catch {
    return NextResponse.json({ error: "Failed to update settings" }, { status: 400 });
  }
}
