import { createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";

const COOKIE = "ru_admin_session";
const WEEK = 60 * 60 * 24 * 7;

function secret() {
  return (
    process.env.ADMIN_SECRET ||
    process.env.OWNER_SECRET ||
    process.env.OWNER_PASSWORD ||
    "reviewus-admin-dev-secret"
  );
}

function sign(value: string) {
  return createHmac("sha256", secret()).update(value).digest("hex");
}

function sameSecret(a: string, b: string) {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  if (left.length !== right.length) return false;
  return timingSafeEqual(left, right);
}

/** Username from env only — never hardcode credentials in source. */
export function adminUsername() {
  return (process.env.ADMIN_USERNAME || "").trim();
}

/** Password from env only — set on Vercel. */
export function adminPassword() {
  return process.env.ADMIN_PASSWORD || "";
}

/**
 * Scope for this admin login.
 * Empty / `all` / `*` → all businesses (shared /admin).
 * Otherwise only that slug (e.g. hellfight).
 */
export function adminBusinessScope(): "all" | string {
  const raw = (process.env.ADMIN_BUSINESS_SLUG || "").trim().toLowerCase();
  if (!raw || raw === "*" || raw === "all") return "all";
  return raw;
}

/** @deprecated use adminBusinessScope */
export function adminBusinessSlug() {
  return adminBusinessScope();
}

/** Constant-time compare via HMAC digests so lengths never leak. */
function matchesEnv(provided: string, expected: string) {
  const left = sign(`admin-cred:${provided}`);
  const right = sign(`admin-cred:${expected}`);
  return sameSecret(left, right);
}

export function checkAdminLogin(username: string, password: string) {
  const wantUser = adminUsername();
  const wantPass = adminPassword();
  if (!wantUser || !wantPass) return false;

  const userOk = matchesEnv(username.trim(), wantUser);
  const passOk = matchesEnv(password, wantPass);
  return userOk && passOk;
}

export function setAdminSession(scope = adminBusinessScope()) {
  const exp = Date.now() + WEEK * 1000;
  const slug =
    (scope.trim().toLowerCase() || "all").replace(/[^a-z0-9_-]/g, "") || "all";
  const payload = `admin.${slug}.${exp}`;
  cookies().set(COOKIE, `${payload}.${sign(payload)}`, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.VERCEL === "1",
    path: "/",
    maxAge: WEEK,
  });
}

export function clearAdminSession() {
  cookies().set(COOKIE, "", { path: "/", maxAge: 0 });
}

export function getAdminSession(): { businessSlug: string } | null {
  const raw = cookies().get(COOKIE)?.value || "";
  const parts = raw.split(".");
  if (parts.length < 4) return null;
  const [kind, slug, exp, ...sigParts] = parts;
  const sig = sigParts.join(".");
  if (kind !== "admin" || !slug || !exp || !sig) return null;

  const payload = `admin.${slug}.${exp}`;
  const expect = sign(payload);
  try {
    if (sig.length !== expect.length) return null;
    if (!timingSafeEqual(Buffer.from(sig), Buffer.from(expect))) return null;
  } catch {
    return null;
  }
  if (Number(exp) <= Date.now()) return null;
  return { businessSlug: slug.toLowerCase() };
}

export function isAdmin() {
  return Boolean(getAdminSession());
}

export function adminCanAccessSlug(sessionSlug: string, reviewSlug: string) {
  if (sessionSlug === "all") return true;
  return sessionSlug === reviewSlug.trim().toLowerCase();
}
