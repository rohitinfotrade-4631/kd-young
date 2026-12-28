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
  const body = (await req.json()) as {
    status?: string;
    payment_status?: string;
  };
  const sets: string[] = [];
  const vals: (string | number)[] = [];
  if (body.status) {
    sets.push("status = ?");
    vals.push(body.status);
  }
  if (body.payment_status) {
    sets.push("payment_status = ?");
    vals.push(body.payment_status);
  }
  if (sets.length === 0) {
    return NextResponse.json({ error: "No updates" }, { status: 400 });
  }
  vals.push(Number(id));
  getDb()
    .prepare(`UPDATE orders SET ${sets.join(", ")} WHERE id = ?`)
    .run(...vals);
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
  getDb().prepare("DELETE FROM orders WHERE id = ?").run(Number(id));
  return NextResponse.json({ ok: true });
}
