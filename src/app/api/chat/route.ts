import { NextResponse } from "next/server";

function localTravelReply(message: string) {
  const text = message.toLowerCase();
  if (/hello|hi\b|hey|namaste/.test(text)) return "Hi! I can help you explore destinations, find travel companions, and plan your next trip. What are you thinking of?";
  if (/safe|safety|secure|scam/.test(text)) return "A few good habits: review traveler profiles, keep plans and messages on Travio, share your itinerary with someone you trust, and meet in a public place first.";
  if (/budget|cheap|afford/.test(text)) return "For a budget-friendly trip, travel in shoulder season, compare transport options early, and pick a daily spend limit. Tell me your destination and number of days and I can help sketch a plan.";
  if (/weekend|2 day|two day|short trip/.test(text)) return "For a weekend getaway, choose one base, keep travel time short, and plan one main activity each day. Which city are you starting from, and what kind of place do you enjoy?";
  if (/plan|itinerary|trip|destination|where|travel/.test(text)) return "I can help shape a trip around your destination, dates, budget, and travel style. Where would you like to go, and when are you hoping to travel?";
  return "I’m your Travio travel assistant. Ask me about destinations, trip planning, budgets, or traveling safely with a group.";
}

export async function POST(request: Request) {
  let message: string;
  try {
    const body = await request.json();
    message = typeof body?.msg === "string" ? body.msg.trim() : "";
  } catch {
    return NextResponse.json({ error: "Please send a valid message." }, { status: 400 });
  }

  if (!message) return NextResponse.json({ error: "Message cannot be empty." }, { status: 400 });
  if (message.length > 1000) return NextResponse.json({ error: "Please keep your message under 1,000 characters." }, { status: 413 });

  try {
    const response = await fetch("http://127.0.0.1:5000/get", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ msg: message }),
      signal: AbortSignal.timeout(1800),
      cache: "no-store",
    });

    if (response.ok) {
      const data = await response.json();
      const reply = typeof data?.reply === "string" ? data.reply : typeof data?.response === "string" ? data.response : "";
      if (reply.trim()) return NextResponse.json({ reply: reply.trim() });
    }
  } catch {
    // Keep chat usable when the optional local assistant service is offline.
  }

  return NextResponse.json({ reply: localTravelReply(message) });
}
