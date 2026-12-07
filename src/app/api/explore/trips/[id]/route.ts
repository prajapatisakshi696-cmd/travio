import { NextResponse } from "next/server";
import { getExploreTrip } from "@/lib/trips";

export const runtime = "nodejs";

export async function GET(_request: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  if (!/^\d+$/.test(id)) return NextResponse.json({ error: "Trip not found." }, { status: 404 });
  try {
    const trip = await getExploreTrip(Number(id));
    if (!trip) return NextResponse.json({ error: "Trip not found." }, { status: 404 });
    return NextResponse.json({ trip });
  } catch {
    return NextResponse.json({ error: "Could not load trip details." }, { status: 500 });
  }
}
