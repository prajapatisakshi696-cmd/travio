import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { findSessionUser, sessionCookieName } from "@/lib/auth";
import { createUserTrip, listUserTrips, type TripActivity } from "@/lib/trips";
import { consumeRequestLimit } from "@/lib/rate-limit";

export const runtime = "nodejs";

function validDate(value: unknown): value is string {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

async function currentUser() {
  const token = (await cookies()).get(sessionCookieName)?.value;
  return token ? await findSessionUser(token) : null;
}

export async function GET() {
  const user = await currentUser();
  if (!user) return NextResponse.json({ error: "Sign in to view your trips." }, { status: 401 });
  try {
    return NextResponse.json({ trips: await listUserTrips(user.id) });
  } catch {
    return NextResponse.json({ error: "Could not load trips. Please try again." }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const rate = await consumeRequestLimit(request, "trip-create", 10, 60 * 60 * 1000);
  if (!rate.allowed) return NextResponse.json({ error: "You have created several trips recently. Try again later." }, { status: 429, headers: { "Retry-After": String(rate.retryAfterSeconds) } });
  const user = await currentUser();
  if (!user) return NextResponse.json({ error: "Sign in to save a trip." }, { status: 401 });

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const payload = (body ?? {}) as Record<string, unknown>;
  const title = typeof payload.title === "string" ? payload.title.trim() : "";
  const destination = typeof payload.destination === "string" ? payload.destination.trim() : "";
  const startDate = payload.startDate;
  const endDate = payload.endDate;
  const maxTravelers = payload.maxTravelers === undefined ? 4 : payload.maxTravelers;
  if (!title || title.length > 100 || !destination || destination.length > 120 || !validDate(startDate) || !validDate(endDate)) {
    return NextResponse.json({ error: "Enter a trip name, destination, and valid travel dates." }, { status: 400 });
  }
  if (typeof maxTravelers !== "number" || !Number.isInteger(maxTravelers) || maxTravelers < 2 || maxTravelers > 20) {
    return NextResponse.json({ error: "Choose a group size between 2 and 20 travelers." }, { status: 400 });
  }
  if (endDate < startDate) return NextResponse.json({ error: "Your return date must be after your start date." }, { status: 400 });

  const rawActivities = payload.activities ?? [];
  if (!Array.isArray(rawActivities) || rawActivities.length > 30) {
    return NextResponse.json({ error: "Add up to 30 itinerary activities." }, { status: 400 });
  }
  const activities: TripActivity[] = [];
  for (const entry of rawActivities) {
    if (!entry || typeof entry !== "object") return NextResponse.json({ error: "An itinerary activity is invalid." }, { status: 400 });
    const item = entry as Record<string, unknown>;
    const activity = typeof item.activity === "string" ? item.activity.trim() : "";
    const date = item.date === "" || item.date === undefined ? "" : item.date;
    if (!activity) continue;
    if (activity.length > 160 || (date !== "" && (!validDate(date) || date < startDate || date > endDate))) {
      return NextResponse.json({ error: "Check the activity name and make sure its date falls within the trip." }, { status: 400 });
    }
    activities.push({ activity, date: date as string });
  }

  try {
    const trip = await createUserTrip({ userId: user.id, title, destination, startDate, endDate, activities, maxTravelers });
    return NextResponse.json({ trip }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Could not save this trip. Please try again." }, { status: 500 });
  }
}
