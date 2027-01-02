import { NextResponse } from "next/server";
import { consumeRequestLimit } from "@/lib/rate-limit";

export const maxDuration = 60;

// Wake the Python service while the visitor is reading the chat welcome.
export async function GET() {
  const isVercel = process.env.VERCEL === "1";
  const backendUrl = process.env.CHATBOT_BACKEND_URL || (isVercel ? "" : "http://127.0.0.1:5000");
  if (!backendUrl) {
    return NextResponse.json({ error: "Chatbot backend is not configured." }, { status: 503 });
  }

  try {
    const response = await fetch(`${backendUrl.replace(/\/$/, "")}/health`, {
      signal: AbortSignal.timeout(20000),
      cache: "no-store",
    });
    if (!response.ok) return NextResponse.json({ error: "Chatbot backend is starting." }, { status: 503 });
    return NextResponse.json({ status: "ready" });
  } catch {
    return NextResponse.json({ error: "Chatbot backend is starting." }, { status: 503 });
  }
}

export async function POST(request: Request) {
  const rate = await consumeRequestLimit(request, "chat", 30, 10 * 60 * 1000);
  if (!rate.allowed) return NextResponse.json({ error: "You have sent several messages. Please wait a few minutes and try again." }, { status: 429, headers: { "Retry-After": String(rate.retryAfterSeconds) } });
  let message: string;
  let threadId: string;
  try {
    const body = await request.json();
    message = typeof body?.msg === "string" ? body.msg.trim() : "";
    threadId = typeof body?.thread_id === "string" ? body.thread_id : "";
  } catch {
    return NextResponse.json({ error: "Please send a valid message." }, { status: 400 });
  }

  if (!message) return NextResponse.json({ error: "Message cannot be empty." }, { status: 400 });
  if (message.length > 1000) return NextResponse.json({ error: "Please keep your message under 1,000 characters." }, { status: 413 });
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(threadId)) {
    return NextResponse.json({ error: "Please refresh the page and try again." }, { status: 400 });
  }

  const isVercel = process.env.VERCEL === "1";
  const backendUrl = process.env.CHATBOT_BACKEND_URL || (isVercel ? "" : "http://127.0.0.1:5000");
  if (!backendUrl) {
    return NextResponse.json(
      { error: "Chatbot backend is not configured. Set CHATBOT_BACKEND_URL in Vercel." },
      { status: 503 },
    );
  }

  try {
    const timeoutMs = Number(process.env.CHATBOT_TIMEOUT_MS) || 55000;
    const response = await fetch(`${backendUrl.replace(/\/$/, "")}/get`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ msg: message, thread_id: threadId }),
      signal: AbortSignal.timeout(timeoutMs),
      cache: "no-store",
    });

    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      const error = typeof data?.error === "string" ? data.error : "The chatbot backend could not answer.";
      return NextResponse.json({ error }, { status: 502 });
    }

    const reply = typeof data?.reply === "string" ? data.reply : typeof data?.response === "string" ? data.response : "";
    if (reply.trim()) return NextResponse.json({ reply: reply.trim() });
    return NextResponse.json({ error: "The chatbot backend returned an empty reply." }, { status: 502 });
  } catch (error) {
    console.error("Chatbot backend request failed:", error);
    return NextResponse.json(
      { error: "Could not reach the chatbot backend. Check that it is running and CHATBOT_BACKEND_URL is correct." },
      { status: 502 },
    );
  }
}
