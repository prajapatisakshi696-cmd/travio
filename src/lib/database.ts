import "server-only";

import { neon } from "@neondatabase/serverless";
import { mkdirSync } from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";

type DbResult = { changes: number; lastInsertRowid?: number };
const connectionString = process.env.DATABASE_URL || process.env.POSTGRES_URL;
const cloudRuntime = process.env.VERCEL === "1" || process.env.VERCEL === "true";
const sql = connectionString ? neon(connectionString) : null;
let sqlite: DatabaseSync | null = null;
let schemaReady: Promise<void> | null = null;

function initializeSqlite() {
  const databasePath = process.env.TRAVIO_AUTH_DB_PATH || path.join(process.cwd(), ".data", "travio.sqlite");
  mkdirSync(path.dirname(databasePath), { recursive: true });
  sqlite = new DatabaseSync(databasePath);
  sqlite.exec(`
    PRAGMA busy_timeout = 5000;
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
  const tripColumns = sqlite.prepare("PRAGMA table_info(trips)").all() as { name: string }[];
  if (!tripColumns.some(column => column.name === "max_travelers")) {
    sqlite.exec("ALTER TABLE trips ADD COLUMN max_travelers INTEGER NOT NULL DEFAULT 4");
  }
}

async function initializePostgres() {
  if (!sql) return;
  await sql.query(`CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY, name TEXT NOT NULL, email TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL, password_salt TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
  )`);
  await sql.query(`CREATE TABLE IF NOT EXISTS sessions (
    token_hash TEXT PRIMARY KEY, user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    expires_at BIGINT NOT NULL
  )`);
  await sql.query(`CREATE TABLE IF NOT EXISTS trips (
    id SERIAL PRIMARY KEY, user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title TEXT NOT NULL, destination TEXT NOT NULL, start_date TEXT NOT NULL, end_date TEXT NOT NULL,
    status TEXT NOT NULL CHECK (status IN ('upcoming', 'ongoing', 'past')),
    max_travelers INTEGER NOT NULL DEFAULT 4, image TEXT NOT NULL,
    activities_json TEXT NOT NULL DEFAULT '[]',
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
  )`);
  await sql.query("ALTER TABLE trips ADD COLUMN IF NOT EXISTS max_travelers INTEGER NOT NULL DEFAULT 4");
  await sql.query("CREATE INDEX IF NOT EXISTS trips_user_date_idx ON trips (user_id, start_date)");
  await sql.query(`CREATE TABLE IF NOT EXISTS trip_participants (
    id SERIAL PRIMARY KEY, trip_id INTEGER NOT NULL REFERENCES trips(id) ON DELETE CASCADE,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    status TEXT NOT NULL DEFAULT 'requested' CHECK (status IN ('requested', 'accepted', 'declined')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    UNIQUE (trip_id, user_id)
  )`);
}

function requireDatabase() {
  if (cloudRuntime && !sql) throw new Error("Set DATABASE_URL (or POSTGRES_URL) in the Vercel project to enable persistent storage.");
}

async function ensureSchema() {
  requireDatabase();
  if (!schemaReady) {
    schemaReady = sql ? initializePostgres() : Promise.resolve().then(initializeSqlite);
  }
  try {
    await schemaReady;
  } catch (error) {
    schemaReady = null;
    throw error;
  }
}

function postgresPlaceholders(query: string) {
  let position = 0;
  return query.replace(/\?/g, () => `$${++position}`);
}

export async function queryRows<T>(query: string, ...parameters: unknown[]): Promise<T[]> {
  await ensureSchema();
  if (sql) return await sql.query(postgresPlaceholders(query), parameters) as T[];
  return sqlite!.prepare(query).all(...parameters as (string | number | bigint | null | Uint8Array)[]) as T[];
}

export async function queryOne<T>(query: string, ...parameters: unknown[]): Promise<T | undefined> {
  await ensureSchema();
  if (sql) return (await sql.query(postgresPlaceholders(query), parameters) as T[])[0];
  return sqlite!.prepare(query).get(...parameters as (string | number | bigint | null | Uint8Array)[]) as T | undefined;
}

export async function execute(query: string, parameters: unknown[] = [], returningId = false): Promise<DbResult> {
  await ensureSchema();
  if (sql) {
    const statement = returningId ? `${query} RETURNING id` : query;
    const rows = await sql.query(postgresPlaceholders(statement), parameters) as { id?: number | string }[];
    return { changes: rows.length, lastInsertRowid: rows[0]?.id === undefined ? undefined : Number(rows[0].id) };
  }
  const result = sqlite!.prepare(query).run(...parameters as (string | number | bigint | null | Uint8Array)[]);
  return { changes: Number(result.changes), lastInsertRowid: Number(result.lastInsertRowid) };
}
