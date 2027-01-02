import { NextResponse } from "next/server";
import { resetPasswordWithToken } from "@/lib/auth";
import { consumeRequestLimit } from "@/lib/rate-limit";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const rate = await consumeRequestLimit(request, "password-reset-complete", 10, 15 * 60 * 1000);
  if (!rate.allowed) return NextResponse.json({ error: "Too many requests. Try again later." }, { status: 429, headers: { "Retry-After": String(rate.retryAfterSeconds) } });
  try {
    const body = await request.json() as { token?: unknown; password?: unknown };
    if (typeof body.token !== "string" || typeof body.password !== "string" || body.password.length < 8 || body.password.length > 200) return NextResponse.json({ error: "Use a valid reset link and a password with at least 8 characters." }, { status: 400 });
    const changed = await resetPasswordWithToken(body.token, body.password);
    return changed ? NextResponse.json({ message: "Password updated. Please log in again." }) : NextResponse.json({ error: "This reset link is invalid or expired. Request a new one." }, { status: 400 });
  } catch { return NextResponse.json({ error: "Could not reset the password." }, { status: 503 }); }
}
