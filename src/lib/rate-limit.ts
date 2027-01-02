import "server-only";

import { createHash } from "node:crypto";
import { queryOne, execute } from "@/lib/database";

type BucketRow = { request_count: number | string; window_started_at: number | string };

export async function consumeRequestLimit(request: Request, scope: string, limit: number, windowMs: number) {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const address = request.headers.get("x-real-ip")?.trim() || forwarded || "unknown";
  const bucketKey = createHash("sha256").update(`${scope}:${address}`).digest("hex");
  const now = Date.now();
  const row = await queryOne<BucketRow>(`
    INSERT INTO rate_limits (bucket_key, window_started_at, request_count) VALUES (?, ?, 1)
    ON CONFLICT (bucket_key) DO UPDATE SET
      window_started_at = CASE WHEN excluded.window_started_at >= rate_limits.window_started_at + ? THEN excluded.window_started_at ELSE rate_limits.window_started_at END,
      request_count = CASE WHEN excluded.window_started_at >= rate_limits.window_started_at + ? THEN 1 ELSE rate_limits.request_count + 1 END
    RETURNING request_count, window_started_at
  `, bucketKey, now, windowMs, windowMs);
  if (Math.random() < 0.01) void execute("DELETE FROM rate_limits WHERE window_started_at < ?", [now - 24 * 60 * 60 * 1000]).catch(() => undefined);
  const count = Number(row?.request_count ?? 1);
  const started = Number(row?.window_started_at ?? now);
  return { allowed: count <= limit, retryAfterSeconds: Math.max(1, Math.ceil((started + windowMs - now) / 1000)) };
}
