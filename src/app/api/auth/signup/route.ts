import { NextResponse } from "next/server";
import { createUser, issueSession, sessionCookieName, sessionCookieOptions } from "@/lib/auth";
import { consumeRequestLimit } from "@/lib/rate-limit";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const rate = await consumeRequestLimit(request, "signup", 5, 60 * 60 * 1000);
  if (!rate.allowed) return NextResponse.json({ error: "Too many sign-up attempts. Try again later." }, { status: 429, headers: { "Retry-After": String(rate.retryAfterSeconds) } });
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }
  const { name, email, password } = (body ?? {}) as Record<string, unknown>;
  if (typeof name !== "string" || !name.trim() || typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) || typeof password !== "string" || password.length < 8) {
    return NextResponse.json({ error: "Enter a name, valid email, and password with at least 8 characters." }, { status: 400 });
  }
  try {
    const user = await createUser(name, email, password);
    if (!user) return NextResponse.json({ error: "An account with this email already exists." }, { status: 409 });
    const session = await issueSession(user.id);
    const response = NextResponse.json({ user }, { status: 201 });
    response.cookies.set(sessionCookieName, session.token, { ...sessionCookieOptions, maxAge: session.maxAge });
    return response;
  } catch {
    return NextResponse.json({ error: "Account service is unavailable. Check the production database connection and try again." }, { status: 503 });
  }
}
