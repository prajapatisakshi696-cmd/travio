import "server-only";

import { createHash, randomBytes, scrypt as scryptCallback, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { execute, queryOne, runDbTransaction } from "@/lib/database";

const scrypt = promisify(scryptCallback);
const SESSION_COOKIE = "travio_session";
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7;

type UserRow = { id: number; name: string; email: string; password_hash: string; password_salt: string };
export type PublicUser = { id: number; name: string; email: string };

function hashToken(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

async function hashPassword(password: string, salt: string) {
  const result = await scrypt(password, salt, 64) as Buffer;
  return result.toString("hex");
}

export async function createUser(name: string, email: string, password: string) {
  const normalizedEmail = email.trim().toLowerCase();
  const salt = randomBytes(16).toString("hex");
  const passwordHash = await hashPassword(password, salt);
  try {
    const result = await execute(
      "INSERT INTO users (name, email, password_hash, password_salt) VALUES (?, ?, ?, ?)",
      [name.trim(), normalizedEmail, passwordHash, salt], true,
    );
    return { id: result.lastInsertRowid!, name: name.trim(), email: normalizedEmail } satisfies PublicUser;
  } catch (error) {
    if (error instanceof Error && (error.message.includes("UNIQUE constraint failed") || "code" in error && error.code === "23505")) return null;
    throw error;
  }
}

export async function verifyCredentials(identifier: string, password: string): Promise<PublicUser | null> {
  const email = identifier.trim().toLowerCase();
  const user = await queryOne<UserRow>("SELECT * FROM users WHERE email = ?", email);
  if (!user) return null;
  const actual = Buffer.from(await hashPassword(password, user.password_salt), "hex");
  const expected = Buffer.from(user.password_hash, "hex");
  if (actual.length !== expected.length || !timingSafeEqual(actual, expected)) return null;
  return { id: user.id, name: user.name, email: user.email };
}

export async function issueSession(userId: number, rememberMe = true) {
  const token = randomBytes(32).toString("base64url");
  const maxAge = rememberMe ? SESSION_TTL_SECONDS : 60 * 60 * 24;
  const expiresAt = Math.floor(Date.now() / 1000) + maxAge;
  await execute("INSERT INTO sessions (token_hash, user_id, expires_at) VALUES (?, ?, ?)", [hashToken(token), userId, expiresAt]);
  return { token, maxAge };
}

export async function findSessionUser(token: string): Promise<PublicUser | null> {
  const now = Math.floor(Date.now() / 1000);
  await execute("DELETE FROM sessions WHERE expires_at <= ?", [now]);
  const user = await queryOne<PublicUser>(`
    SELECT users.id, users.name, users.email
    FROM sessions JOIN users ON users.id = sessions.user_id
    WHERE sessions.token_hash = ? AND sessions.expires_at > ?
  `, hashToken(token), now);
  return user ?? null;
}

export async function revokeSession(token: string) {
  await execute("DELETE FROM sessions WHERE token_hash = ?", [hashToken(token)]);
}

export async function findUserByEmail(email: string): Promise<PublicUser | null> {
  const user = await queryOne<PublicUser>("SELECT id, name, email FROM users WHERE email = ?", email.trim().toLowerCase());
  return user ?? null;
}

export async function createEmailChallenge(userId: number, purpose: "password_reset" | "email_otp", token: string, ttlSeconds: number) {
  const expiresAt = Math.floor(Date.now() / 1000) + ttlSeconds;
  await execute(`INSERT INTO auth_challenges (user_id, purpose, token_hash, expires_at, attempts, consumed_at)
    VALUES (?, ?, ?, ?, 0, NULL) ON CONFLICT (user_id, purpose) DO UPDATE SET
    token_hash = excluded.token_hash, expires_at = excluded.expires_at, attempts = 0, consumed_at = NULL`,
  [userId, purpose, hashToken(token), expiresAt]);
}

export async function verifyEmailOtp(userId: number, code: string): Promise<boolean> {
  return runDbTransaction(async db => {
    const challenge = await db.queryOne<{ token_hash: string; expires_at: number; attempts: number; consumed_at: number | null }>(
      `SELECT token_hash, expires_at, attempts, consumed_at FROM auth_challenges WHERE user_id = ? AND purpose = 'email_otp'${db.isPostgres ? " FOR UPDATE" : ""}`, userId);
    const now = Math.floor(Date.now() / 1000);
    if (!challenge || challenge.consumed_at || challenge.expires_at <= now || challenge.attempts >= 5) return false;
    const actual = Buffer.from(hashToken(code), "hex");
    const expected = Buffer.from(challenge.token_hash, "hex");
    const valid = actual.length === expected.length && timingSafeEqual(actual, expected);
    if (!valid) await db.execute("UPDATE auth_challenges SET attempts = attempts + 1 WHERE user_id = ? AND purpose = 'email_otp'", [userId]);
    else await db.execute("UPDATE auth_challenges SET consumed_at = ? WHERE user_id = ? AND purpose = 'email_otp'", [now, userId]);
    return valid;
  });
}

export async function resetPasswordWithToken(token: string, password: string): Promise<boolean> {
  const salt = randomBytes(16).toString("hex");
  const passwordHash = await hashPassword(password, salt);
  return runDbTransaction(async db => {
    const challenge = await db.queryOne<{ user_id: number; token_hash: string; expires_at: number; attempts: number; consumed_at: number | null }>(
      `SELECT user_id, token_hash, expires_at, attempts, consumed_at FROM auth_challenges WHERE purpose = 'password_reset' AND token_hash = ?${db.isPostgres ? " FOR UPDATE" : ""}`, hashToken(token));
    const now = Math.floor(Date.now() / 1000);
    if (!challenge || challenge.consumed_at || challenge.expires_at <= now || challenge.attempts >= 5) return false;
    await db.execute("UPDATE users SET password_hash = ?, password_salt = ? WHERE id = ?", [passwordHash, salt, challenge.user_id]);
    await db.execute("UPDATE auth_challenges SET consumed_at = ? WHERE user_id = ? AND purpose = 'password_reset'", [now, challenge.user_id]);
    await db.execute("DELETE FROM sessions WHERE user_id = ?", [challenge.user_id]);
    return true;
  });
}

export const sessionCookieName = SESSION_COOKIE;
export const sessionCookieOptions = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
};
