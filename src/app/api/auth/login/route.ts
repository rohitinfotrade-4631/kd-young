import { NextResponse } from "next/server";
import {
  COOKIE_NAME,
  createSessionToken,
  getAdminCredentials,
} from "@/lib/auth";

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as { username?: string; password?: string };
    const creds = getAdminCredentials();
    if (
      body.username === creds.username &&
      body.password === creds.password
    ) {
      const token = createSessionToken(creds.username);
      const res = NextResponse.json({ ok: true, username: creds.username });
      res.cookies.set(COOKIE_NAME, token, {
        httpOnly: true,
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24 * 7,
      });
      return res;
    }
    return NextResponse.json(
      { error: "Invalid username or password" },
      { status: 401 }
    );
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
