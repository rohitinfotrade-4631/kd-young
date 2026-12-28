import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { getDb, getReviews } from "@/lib/db";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const includeAll = url.searchParams.get("all") === "1";
  return NextResponse.json(getReviews(!includeAll));
}

export async function POST(req: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = (await req.json()) as {
    author_name: string;
    rating?: number;
    relative_date?: string;
    comment: string;
    order_type?: string;
    source_url?: string;
  };
  const res = getDb()
    .prepare(
      `INSERT INTO reviews (author_name, rating, relative_date, comment, order_type, source_url, is_visible)
       VALUES (?, ?, ?, ?, ?, ?, 1)`
    )
    .run(
      body.author_name,
      Number(body.rating || 5),
      body.relative_date || "Recently",
      body.comment,
      body.order_type || "Dine in",
      body.source_url || "https://maps.app.goo.gl/aWNUiCgGoi8pZp7i7?g_st=iw"
    );
  return NextResponse.json({ id: res.lastInsertRowid, ok: true });
}
