import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { findSessionUser, sessionCookieName } from "@/lib/auth";

export const runtime = "nodejs";

export async function GET() {
  const token = (await cookies()).get(sessionCookieName)?.value;
  const user = token ? findSessionUser(token) : null;
  return NextResponse.json({ user });
}
