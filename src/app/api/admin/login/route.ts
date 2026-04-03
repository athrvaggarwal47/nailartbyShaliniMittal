import {
  adminCookieOptions,
  isAdminConfigured,
  signAdminSession,
  validateAdminCredentials,
} from "@/lib/auth";
import { adminLoginSchema } from "@/lib/validations";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = adminLoginSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid credentials." },
      { status: 400 },
    );
  }

  if (!isAdminConfigured()) {
    return NextResponse.json(
      { error: "Admin credentials are not configured yet." },
      { status: 500 },
    );
  }

  const isValid = await validateAdminCredentials(parsed.data.email, parsed.data.password);

  if (!isValid) {
    return NextResponse.json({ error: "Incorrect email or password." }, { status: 401 });
  }

  const token = await signAdminSession(parsed.data.email);
  const response = NextResponse.json({ ok: true });

  response.cookies.set({
    ...adminCookieOptions(),
    value: token,
  });

  return response;
}
