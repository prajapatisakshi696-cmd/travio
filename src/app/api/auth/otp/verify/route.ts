import { NextResponse } from "next/server";
import { findUserByEmail, issueSession, sessionCookieName, sessionCookieOptions, verifyEmailOtp } from "@/lib/auth";
import { consumeRequestLimit } from "@/lib/rate-limit";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const rate = await consumeRequestLimit(request, "email-otp-verify", 10, 15 * 60 * 1000);
  if (!rate.allowed) return NextResponse.json({ error: "Too many requests. Try again later." }, { status: 429, headers: { "Retry-After": String(rate.retryAfterSeconds) } });
  try {
    const body = await request.json() as { email?: unknown; code?: unknown };
    if (typeof body.email !== "string" || typeof body.code !== "string" || !/^\d{6}$/.test(body.code)) return NextResponse.json({ error: "Enter the email and 6-digit code." }, { status: 400 });
    const user = await findUserByEmail(body.email);
    if (!user || !await verifyEmailOtp(user.id, body.code)) return NextResponse.json({ error: "The code is invalid or expired." }, { status: 401 });
    const session = await issueSession(user.id);
    const response = NextResponse.json({ user });
    response.cookies.set(sessionCookieName, session.token, { ...sessionCookieOptions, maxAge: session.maxAge });
    return response;
  } catch { return NextResponse.json({ error: "Login service is unavailable." }, { status: 503 }); }
}
