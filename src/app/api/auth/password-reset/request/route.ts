import { randomBytes } from "node:crypto";
import { NextResponse } from "next/server";
import { createEmailChallenge, findUserByEmail } from "@/lib/auth";
import { sendEmail } from "@/lib/email";
import { consumeRequestLimit } from "@/lib/rate-limit";

export const runtime = "nodejs";
const message = "If an account exists for that email, a password reset link has been sent.";

export async function POST(request: Request) {
  const rate = await consumeRequestLimit(request, "password-reset-request", 5, 15 * 60 * 1000);
  if (!rate.allowed) return NextResponse.json({ error: "Too many requests. Try again later." }, { status: 429, headers: { "Retry-After": String(rate.retryAfterSeconds) } });
  try {
    const body = await request.json() as { email?: unknown };
    if (typeof body.email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email.trim())) return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
    const user = await findUserByEmail(body.email);
    if (user) {
      const token = randomBytes(32).toString("base64url");
      await createEmailChallenge(user.id, "password_reset", token, 30 * 60);
      const base = process.env.APP_BASE_URL || (process.env.VERCEL ? "" : new URL(request.url).origin);
      if (!base) throw new Error("APP_BASE_URL must be configured in hosted environments.");
      const link = `${base.replace(/\/$/, "")}/reset-password?token=${encodeURIComponent(token)}`;
      await sendEmail(user.email, "Reset your Travio password", `Use this link within 30 minutes to reset your password: ${link}`, `<p>Use the link below within 30 minutes to reset your Travio password.</p><p><a href="${link}">Reset password</a></p>`);
    }
    return NextResponse.json({ message });
  } catch { return NextResponse.json({ error: "Email delivery is unavailable. Please try again later." }, { status: 503 }); }
}
