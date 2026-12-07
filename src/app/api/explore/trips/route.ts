import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { findSessionUser, sessionCookieName } from "@/lib/auth";
import { listExploreTrips } from "@/lib/trips";

export const runtime = "nodejs";

export async function GET() {
  try {
    const token = (await cookies()).get(sessionCookieName)?.value;
    const user = token ? await findSessionUser(token) : null;
    return NextResponse.json({ trips: await listExploreTrips(user?.id) });
  } catch {
    return NextResponse.json({ error: "Could not load trips right now." }, { status: 500 });
  }
}
