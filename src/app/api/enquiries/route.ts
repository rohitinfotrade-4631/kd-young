import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { getDb, getEnquiries } from "@/lib/db";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json(getEnquiries());
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      name: string;
      phone: string;
      email?: string;
      subject?: string;
      message: string;
    };
    if (!body.name?.trim() || !body.phone?.trim() || !body.message?.trim()) {
      return NextResponse.json(
        { error: "Name, phone, and message are required." },
        { status: 400 }
      );
    }
    const res = getDb()
      .prepare(
        `INSERT INTO enquiries (name, phone, email, subject, message, status)
         VALUES (?, ?, ?, ?, ?, 'new')`
      )
      .run(
        body.name.trim(),
        body.phone.trim(),
        body.email?.trim() || "",
        body.subject?.trim() || "General Enquiry",
        body.message.trim()
      );
    return NextResponse.json({ ok: true, id: res.lastInsertRowid });
  } catch {
    return NextResponse.json({ error: "Failed to submit" }, { status: 400 });
  }
}

export async function PATCH(req: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = (await req.json()) as { id: number; status: string };
  getDb()
    .prepare("UPDATE enquiries SET status = ? WHERE id = ?")
    .run(body.status, Number(body.id));
  return NextResponse.json({ ok: true });
}
