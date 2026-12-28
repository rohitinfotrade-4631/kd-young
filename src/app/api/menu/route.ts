import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { getCategories, getDb, getMenuItems } from "@/lib/db";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const includeAll = url.searchParams.get("all") === "1";
  return NextResponse.json({
    categories: getCategories(!includeAll),
    items: getMenuItems(!includeAll),
  });
}

export async function POST(req: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = (await req.json()) as {
      category_id: number;
      name: string;
      description?: string;
      price: number;
      sizes_json?: string;
      dietary?: "veg" | "non-veg";
      image_url: string;
      badge?: string;
      is_featured?: number;
      is_bestseller?: number;
      is_available?: number;
    };
    const db = getDb();
    const slug = `${body.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "")}-${Date.now().toString(36)}`;
    const res = db
      .prepare(
        `INSERT INTO menu_items (category_id, name, slug, description, price, sizes_json, dietary, image_url, badge, is_featured, is_bestseller, is_available)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .run(
        Number(body.category_id),
        body.name,
        slug,
        body.description || "",
        Number(body.price),
        body.sizes_json || "[]",
        body.dietary || "veg",
        body.image_url || "/images/food/burger.jpg",
        body.badge || "",
        body.is_featured ? 1 : 0,
        body.is_bestseller ? 1 : 0,
        body.is_available === 0 ? 0 : 1
      );
    return NextResponse.json({ id: res.lastInsertRowid, ok: true });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to create item" }, { status: 400 });
  }
}
