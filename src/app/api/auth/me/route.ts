import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { findSessionUser, sessionCookieName } from "@/lib/auth";

export const runtime = "nodejs";

export async function GET() {
  try {
    const token = (await cookies()).get(sessionCookieName)?.value;
    const user = token ? await findSessionUser(token) : null;
    return NextResponse.json({ user });
  } catch {
    return NextResponse.json({ error: "Authentication service is unavailable. Check the database configuration." }, { status: 503 });
  }
}
