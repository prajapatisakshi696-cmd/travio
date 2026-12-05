import "server-only";

import { createHash, randomBytes, scrypt as scryptCallback, timingSafeEqual } from "node:crypto";
import { DatabaseSync } from "node:sqlite";
import { promisify } from "node:util";
import { mkdirSync } from "node:fs";
import path from "node:path";

const scrypt = promisify(scryptCallback);
const SESSION_COOKIE = "travio_session";
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7;

type UserRow = { id: number; name: string; email: string; password_hash: string; password_salt: string };
export type PublicUser = { id: number; name: string; email: string };

const databasePath = process.env.TRAVIO_AUTH_DB_PATH || path.join(process.cwd(), ".data", "travio.sqlite");
mkdirSync(path.dirname(databasePath), { recursive: true });
const db = new DatabaseSync(databasePath);
db.exec(`
  PRAGMA journal_mode = WAL;
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL COLLATE NOCASE UNIQUE,
    password_hash TEXT NOT NULL,
    password_salt TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );
  CREATE TABLE IF NOT EXISTS sessions (
    token_hash TEXT PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    expires_at INTEGER NOT NULL
  );
  CREATE TABLE IF NOT EXISTS trips (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    destination TEXT NOT NULL,
    start_date TEXT NOT NULL,
    end_date TEXT NOT NULL,
    status TEXT NOT NULL CHECK (status IN ('upcoming', 'ongoing', 'past')),
    max_travelers INTEGER NOT NULL DEFAULT 4,
    image TEXT NOT NULL,
    activities_json TEXT NOT NULL DEFAULT '[]',
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );
  CREATE INDEX IF NOT EXISTS trips_user_date_idx ON trips (user_id, start_date);
  CREATE TABLE IF NOT EXISTS trip_participants (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    trip_id INTEGER NOT NULL REFERENCES trips(id) ON DELETE CASCADE,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    status TEXT NOT NULL DEFAULT 'requested' CHECK (status IN ('requested', 'accepted', 'declined')),
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    UNIQUE (trip_id, user_id)
  );
`);
const tripColumns = db.prepare("PRAGMA table_info(trips)").all() as { name: string }[];
if (!tripColumns.some((column) => column.name === "max_travelers")) {
  db.exec("ALTER TABLE trips ADD COLUMN max_travelers INTEGER NOT NULL DEFAULT 4");
}

export function getDatabase() {
  return db;
}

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
    const result = db.prepare(
      "INSERT INTO users (name, email, password_hash, password_salt) VALUES (?, ?, ?, ?)",
    ).run(name.trim(), normalizedEmail, passwordHash, salt);
    return { id: Number(result.lastInsertRowid), name: name.trim(), email: normalizedEmail } satisfies PublicUser;
  } catch (error) {
    if (error instanceof Error && error.message.includes("UNIQUE constraint failed")) return null;
    throw error;
  }
}

export async function verifyCredentials(identifier: string, password: string): Promise<PublicUser | null> {
  const email = identifier.trim().toLowerCase();
  const user = db.prepare("SELECT * FROM users WHERE email = ?").get(email) as UserRow | undefined;
  if (!user) return null;
  const actual = Buffer.from(await hashPassword(password, user.password_salt), "hex");
  const expected = Buffer.from(user.password_hash, "hex");
  if (actual.length !== expected.length || !timingSafeEqual(actual, expected)) return null;
  return { id: user.id, name: user.name, email: user.email };
}

export function issueSession(userId: number, rememberMe = true) {
  const token = randomBytes(32).toString("base64url");
  const maxAge = rememberMe ? SESSION_TTL_SECONDS : 60 * 60 * 24;
  const expiresAt = Math.floor(Date.now() / 1000) + maxAge;
  db.prepare("INSERT INTO sessions (token_hash, user_id, expires_at) VALUES (?, ?, ?)")
    .run(hashToken(token), userId, expiresAt);
  return { token, maxAge };
}

export function findSessionUser(token: string): PublicUser | null {
  const now = Math.floor(Date.now() / 1000);
  db.prepare("DELETE FROM sessions WHERE expires_at <= ?").run(now);
  const user = db.prepare(`
    SELECT users.id, users.name, users.email
    FROM sessions JOIN users ON users.id = sessions.user_id
    WHERE sessions.token_hash = ? AND sessions.expires_at > ?
  `).get(hashToken(token), now) as PublicUser | undefined;
  return user ?? null;
}

export function revokeSession(token: string) {
  db.prepare("DELETE FROM sessions WHERE token_hash = ?").run(hashToken(token));
}

export const sessionCookieName = SESSION_COOKIE;
export const sessionCookieOptions = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
};
