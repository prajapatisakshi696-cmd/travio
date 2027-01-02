import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { findSessionUser, sessionCookieName } from "@/lib/auth";
import { requestToJoinTrip } from "@/lib/trips";
import { consumeRequestLimit } from "@/lib/rate-limit";

export const runtime = "nodejs";

export async function POST(request: Request, context: { params: Promise<{ id: string }> }) {
  const rate = await consumeRequestLimit(request, "trip-join", 15, 10 * 60 * 1000);
  if (!rate.allowed) return NextResponse.json({ error: "Too many trip requests. Try again later." }, { status: 429, headers: { "Retry-After": String(rate.retryAfterSeconds) } });
  const token = (await cookies()).get(sessionCookieName)?.value;
  const user = token ? await findSessionUser(token) : null;
  if (!user) return NextResponse.json({ error: "Sign in to request a place." }, { status: 401 });
  const { id } = await context.params;
  if (!/^\d+$/.test(id)) return NextResponse.json({ error: "Trip not found." }, { status: 404 });
  try {
    const result = await requestToJoinTrip(Number(id), user.id);
    if (result === "requested") return NextResponse.json({ status: result }, { status: 201 });
    if (result === "joined-demo") return NextResponse.json({ status: "joined" }, { status: 201 });
    if (result === "already-requested" || result === "already-joined") {
      return NextResponse.json({ status: result });
    }
    const errors = {
      "not-found": [404, "Trip not found."], "own-trip": [400, "You already host this trip."],
      full: [409, "This trip has no places left."], "not-upcoming": [409, "This trip is no longer open for requests."],
    } as const;
    const [status, error] = errors[result];
    return NextResponse.json({ error }, { status });
  } catch {
    return NextResponse.json({ error: "Could not send your request." }, { status: 500 });
  }
}
