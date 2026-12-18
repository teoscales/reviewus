import { NextResponse } from "next/server";
import {
  adminBusinessScope,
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
    scope: session.businessSlug,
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

  const scope = adminBusinessScope();
  setAdminSession(scope);
  return NextResponse.json({ ok: true, businessSlug: scope, scope });
}

export async function DELETE() {
  clearAdminSession();
  return NextResponse.json({ ok: true });
}
