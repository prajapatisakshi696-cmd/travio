import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { findSessionUser, sessionCookieName } from "@/lib/auth";
import { listTripJoinRequests, updateTripJoinRequest } from "@/lib/trips";

export const runtime = "nodejs";

async function authenticatedUser() {
  const token = (await cookies()).get(sessionCookieName)?.value;
  return token ? await findSessionUser(token) : null;
}

export async function GET() {
  const user = await authenticatedUser();
  if (!user) return NextResponse.json({ error: "Sign in to view trip requests." }, { status: 401 });
  try { return NextResponse.json({ requests: await listTripJoinRequests(user.id) }); }
  catch { return NextResponse.json({ error: "Could not load trip requests." }, { status: 500 }); }
}

export async function PATCH(request: Request) {
  const user = await authenticatedUser();
  if (!user) return NextResponse.json({ error: "Sign in to manage trip requests." }, { status: 401 });
  let body: unknown;
  try { body = await request.json(); }
  catch { return NextResponse.json({ error: "Invalid request body." }, { status: 400 }); }
  const payload = body as { id?: unknown; status?: unknown };
  if (!Number.isInteger(payload?.id) || (payload.status !== "accepted" && payload.status !== "declined")) {
    return NextResponse.json({ error: "Choose a valid request and response." }, { status: 400 });
  }
  try {
    const updated = await updateTripJoinRequest(payload.id as number, user.id, payload.status);
    if (!updated) return NextResponse.json({ error: "Request is unavailable or was already reviewed." }, { status: 404 });
    return NextResponse.json({ status: payload.status });
  } catch { return NextResponse.json({ error: "Could not update this request." }, { status: 500 }); }
}
