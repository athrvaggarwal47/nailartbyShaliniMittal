/**
 * src/lib/auth.ts
 *
 * Admin authentication helpers:
 *  - validateAdminCredentials — bcrypt password check
 *  - signAdminSession / verifyAdminSession — JWT via jose
 *  - getAdminSession / requireAdmin — Next.js cookie helpers
 */

import bcrypt from "bcryptjs";
import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { env, isAdminConfigured } from "@/lib/env";

export { isAdminConfigured };

const SESSION_COOKIE_NAME = "lustre-admin-session";

/**
 * Returns the SESSION_SECRET as a Uint8Array for jose.
 * Falls back to a development-only secret so the app doesn't crash in dev
 * when SESSION_SECRET isn't set — but login will fail with a clear message.
 */
function getSessionSecret() {
  const secret = env.SESSION_SECRET ?? "development-only-secret-change-me";
  return new TextEncoder().encode(secret);
}

/**
 * Compares the supplied password against the stored bcrypt hash.
 * Returns false immediately if admin is not configured.
 */
export async function validateAdminCredentials(identifier: string, password: string) {
  if (!env.ADMIN_EMAIL || !env.ADMIN_PASSWORD_HASH) {
    return false;
  }

  // Case-insensitive email comparison.
  if (identifier.toLowerCase() !== env.ADMIN_EMAIL.toLowerCase()) {
    return false;
  }

  return bcrypt.compare(password, env.ADMIN_PASSWORD_HASH);
}

/** Signs a 7-day JWT for the admin session. */
export async function signAdminSession(email: string) {
  return new SignJWT({ email, role: "admin" })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(getSessionSecret());
}

/** Verifies and decodes a JWT. Returns null if invalid or expired. */
export async function verifyAdminSession(token?: string) {
  if (!token) return null;

  try {
    const { payload } = await jwtVerify(token, getSessionSecret());
    return payload;
  } catch {
    // Token expired, tampered, or signed with wrong secret.
    return null;
  }
}

/** Reads the session cookie and verifies it. */
export async function getAdminSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  return verifyAdminSession(token);
}

/** Use in server components / route handlers that require admin auth. */
export async function requireAdmin() {
  const session = await getAdminSession();

  if (!session) {
    redirect("/admin/login");
  }

  return session;
}

/** Shared cookie options used by login and logout routes. */
export function adminCookieOptions() {
  return {
    name: SESSION_COOKIE_NAME,
    httpOnly: true,
    // Only send over HTTPS in production; allow HTTP in local dev.
    secure: env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
    // 7 days in seconds.
    maxAge: 60 * 60 * 24 * 7,
  };
}
