import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { getDb } from "@/lib/db";

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { id } = await context.params;
  const body = (await req.json()) as Record<string, unknown>;
  const allowed = [
    "title",
    "subtitle",
    "description",
    "offer_price",
    "original_price",
    "image_url",
    "badge",
    "expires_at",
    "is_active",
  ];
  const sets: string[] = [];
  const values: (string | number)[] = [];
  for (const key of allowed) {
    if (key in body) {
      sets.push(`${key} = ?`);
      values.push(body[key] as string | number);
    }
  }
  if (sets.length === 0) {
    return NextResponse.json({ error: "No valid fields" }, { status: 400 });
  }
  values.push(Number(id));
  getDb()
    .prepare(`UPDATE offers SET ${sets.join(", ")} WHERE id = ?`)
    .run(...values);
  return NextResponse.json({ ok: true });
}

export async function DELETE(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { id } = await context.params;
  getDb().prepare("DELETE FROM offers WHERE id = ?").run(Number(id));
  return NextResponse.json({ ok: true });
}
