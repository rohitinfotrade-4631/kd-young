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
  const body = (await req.json()) as { is_visible?: number };
  if ("is_visible" in body) {
    getDb()
      .prepare("UPDATE reviews SET is_visible = ? WHERE id = ?")
      .run(body.is_visible ? 1 : 0, Number(id));
  }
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
  getDb().prepare("DELETE FROM reviews WHERE id = ?").run(Number(id));
  return NextResponse.json({ ok: true });
}
