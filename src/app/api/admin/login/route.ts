import { NextResponse } from "next/server";
import {
  adminBusinessSlug,
  checkAdminLogin,
  clearAdminSession,
  getAdminSession,
  setAdminSession,
} from "@/lib/admin-auth";

export async function GET() {
  const session = getAdminSession();
  if (!session) {
    return NextResponse.json({ admin: false }, { status: 401 });
  }
  return NextResponse.json({
    admin: true,
    businessSlug: session.businessSlug,
  });
}

export async function POST(request: Request) {
  let body: { username?: string; password?: string };
  try {
    body = (await request.json()) as { username?: string; password?: string };
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  if (!checkAdminLogin(body.username ?? "", body.password ?? "")) {
    return NextResponse.json({ error: "Could not sign in" }, { status: 401 });
  }

  const slug = adminBusinessSlug();
  setAdminSession(slug);
  return NextResponse.json({ ok: true, businessSlug: slug });
}

export async function DELETE() {
  clearAdminSession();
  return NextResponse.json({ ok: true });
}
