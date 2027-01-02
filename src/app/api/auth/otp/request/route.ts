import { randomInt } from "node:crypto";
import { NextResponse } from "next/server";
import { createEmailChallenge, findUserByEmail } from "@/lib/auth";
import { sendEmail } from "@/lib/email";
import { consumeRequestLimit } from "@/lib/rate-limit";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const rate = await consumeRequestLimit(request, "email-otp-request", 5, 15 * 60 * 1000);
  if (!rate.allowed) return NextResponse.json({ error: "Too many requests. Try again later." }, { status: 429, headers: { "Retry-After": String(rate.retryAfterSeconds) } });
  try {
    const body = await request.json() as { email?: unknown };
    if (typeof body.email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email.trim())) return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
    const user = await findUserByEmail(body.email);
    if (user) {
      const code = String(randomInt(0, 1_000_000)).padStart(6, "0");
      await createEmailChallenge(user.id, "email_otp", code, 10 * 60);
      await sendEmail(user.email, "Your Travio login code", `Your login code is ${code}. It expires in 10 minutes.`, `<p>Your Travio login code is <strong>${code}</strong>.</p><p>It expires in 10 minutes.</p>`);
    }
    return NextResponse.json({ message: "If an account exists for that email, a login code has been sent." });
  } catch { return NextResponse.json({ error: "Email delivery is unavailable. Please try again later." }, { status: 503 }); }
}
