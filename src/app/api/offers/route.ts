import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { getDb, getOffers } from "@/lib/db";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const includeAll = url.searchParams.get("all") === "1";
  return NextResponse.json(getOffers(!includeAll));
}

export async function POST(req: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = (await req.json()) as {
    title: string;
    subtitle?: string;
    description?: string;
    offer_price: number;
    original_price: number;
    image_url?: string;
    badge?: string;
    expires_at?: string;
    is_active?: number;
  };
  const res = getDb()
    .prepare(
      `INSERT INTO offers (title, subtitle, description, offer_price, original_price, image_url, badge, expires_at, is_active)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .run(
      body.title,
      body.subtitle || "",
      body.description || "",
      Number(body.offer_price),
      Number(body.original_price),
      body.image_url || "/images/food/pizza.jpg",
      body.badge || "Special Offer",
      body.expires_at || "",
      body.is_active === 0 ? 0 : 1
    );
  return NextResponse.json({ id: res.lastInsertRowid, ok: true });
}
