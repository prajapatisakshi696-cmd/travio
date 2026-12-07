import { NextResponse } from "next/server";
import { sessionCookieName, sessionCookieOptions, issueSession, verifyCredentials } from "@/lib/auth";

export const runtime = "nodejs";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }
  const { emailOrPhone, password, rememberMe } = (body ?? {}) as Record<string, unknown>;
  if (typeof emailOrPhone !== "string" || typeof password !== "string" || !emailOrPhone.trim() || !password) {
    return NextResponse.json({ error: "Enter your email and password." }, { status: 400 });
  }
  try {
    const user = await verifyCredentials(emailOrPhone, password);
    if (!user) return NextResponse.json({ error: "Email or password is incorrect." }, { status: 401 });
    const session = await issueSession(user.id, rememberMe !== false);
    const response = NextResponse.json({ user });
    response.cookies.set(sessionCookieName, session.token, { ...sessionCookieOptions, maxAge: session.maxAge });
    return response;
  } catch {
    return NextResponse.json({ error: "Login service is unavailable. Check the production database connection and try again." }, { status: 503 });
  }
}
