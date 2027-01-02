import "server-only";

import { neon, Pool } from "@neondatabase/serverless";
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
      places_reserved INTEGER NOT NULL DEFAULT 0,
      demo_key TEXT,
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
    CREATE TABLE IF NOT EXISTS user_profiles (
      user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
      profile_json TEXT NOT NULL DEFAULT '{}',
      updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS rate_limits (
      bucket_key TEXT PRIMARY KEY,
      window_started_at BIGINT NOT NULL,
      request_count INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS auth_challenges (
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      purpose TEXT NOT NULL CHECK (purpose IN ('password_reset', 'email_otp')),
      token_hash TEXT NOT NULL,
      expires_at BIGINT NOT NULL,
      attempts INTEGER NOT NULL DEFAULT 0,
      consumed_at BIGINT,
      PRIMARY KEY (user_id, purpose)
    );
  `);
  const tripColumns = sqlite.prepare("PRAGMA table_info(trips)").all() as { name: string }[];
  if (!tripColumns.some(column => column.name === "max_travelers")) {
    sqlite.exec("ALTER TABLE trips ADD COLUMN max_travelers INTEGER NOT NULL DEFAULT 4");
  }
  if (!tripColumns.some(column => column.name === "places_reserved")) {
    sqlite.exec("ALTER TABLE trips ADD COLUMN places_reserved INTEGER NOT NULL DEFAULT 0");
    sqlite.exec(`UPDATE trips SET places_reserved = (
      SELECT COUNT(*) FROM trip_participants
      WHERE trip_participants.trip_id = trips.id AND trip_participants.status IN ('requested', 'accepted')
    )`);
  }
  if (!tripColumns.some(column => column.name === "demo_key")) {
    sqlite.exec("ALTER TABLE trips ADD COLUMN demo_key TEXT");
  }
  sqlite.exec("CREATE UNIQUE INDEX IF NOT EXISTS trips_demo_key_idx ON trips (demo_key)");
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
    max_travelers INTEGER NOT NULL DEFAULT 4, places_reserved INTEGER NOT NULL DEFAULT 0, demo_key TEXT, image TEXT NOT NULL,
    activities_json TEXT NOT NULL DEFAULT '[]',
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
  )`);
  await sql.query("ALTER TABLE trips ADD COLUMN IF NOT EXISTS max_travelers INTEGER NOT NULL DEFAULT 4");
  await sql.query("ALTER TABLE trips ADD COLUMN IF NOT EXISTS places_reserved INTEGER NOT NULL DEFAULT 0");
  await sql.query("ALTER TABLE trips ADD COLUMN IF NOT EXISTS demo_key TEXT");
  await sql.query("CREATE UNIQUE INDEX IF NOT EXISTS trips_demo_key_idx ON trips (demo_key)");
  await sql.query("CREATE INDEX IF NOT EXISTS trips_user_date_idx ON trips (user_id, start_date)");
  await sql.query(`CREATE TABLE IF NOT EXISTS trip_participants (
    id SERIAL PRIMARY KEY, trip_id INTEGER NOT NULL REFERENCES trips(id) ON DELETE CASCADE,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    status TEXT NOT NULL DEFAULT 'requested' CHECK (status IN ('requested', 'accepted', 'declined')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    UNIQUE (trip_id, user_id)
  )`);
  await sql.query(`UPDATE trips SET places_reserved = (
    SELECT COUNT(*) FROM trip_participants
    WHERE trip_participants.trip_id = trips.id AND trip_participants.status IN ('requested', 'accepted')
  ) WHERE places_reserved = 0`);
  await sql.query(`CREATE TABLE IF NOT EXISTS user_profiles (
    user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
    profile_json TEXT NOT NULL DEFAULT '{}',
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
  )`);
  await sql.query(`CREATE TABLE IF NOT EXISTS rate_limits (
    bucket_key TEXT PRIMARY KEY, window_started_at BIGINT NOT NULL, request_count INTEGER NOT NULL
  )`);
  await sql.query(`CREATE TABLE IF NOT EXISTS auth_challenges (
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    purpose TEXT NOT NULL CHECK (purpose IN ('password_reset', 'email_otp')),
    token_hash TEXT NOT NULL, expires_at BIGINT NOT NULL,
    attempts INTEGER NOT NULL DEFAULT 0, consumed_at BIGINT,
    PRIMARY KEY (user_id, purpose)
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

export type DatabaseSession = {
  isPostgres: boolean;
  queryRows<T>(query: string, ...parameters: unknown[]): Promise<T[]>;
  queryOne<T>(query: string, ...parameters: unknown[]): Promise<T | undefined>;
  execute(query: string, parameters?: unknown[], returningId?: boolean): Promise<DbResult>;
};

export async function runDbTransaction<T>(work: (session: DatabaseSession) => Promise<T>): Promise<T> {
  await ensureSchema();
  if (sql && connectionString) {
    const pool = new Pool({ connectionString });
    const client = await pool.connect();
    const session: DatabaseSession = {
      isPostgres: true,
      async queryRows<R>(query: string, ...parameters: unknown[]) {
        const result = await client.query(postgresPlaceholders(query), parameters);
        return result.rows as R[];
      },
      async queryOne<R>(query: string, ...parameters: unknown[]) {
        const result = await client.query(postgresPlaceholders(query), parameters);
        return result.rows[0] as R | undefined;
      },
      async execute(query, parameters = [], returningId = false) {
        const statement = returningId ? `${query} RETURNING id` : query;
        const result = await client.query(postgresPlaceholders(statement), parameters);
        return { changes: result.rowCount ?? 0, lastInsertRowid: result.rows[0]?.id === undefined ? undefined : Number(result.rows[0].id) };
      },
    };
    try {
      await client.query("BEGIN");
      const result = await work(session);
      await client.query("COMMIT");
      return result;
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    } finally {
      client.release();
      await pool.end();
    }
  }

  sqlite!.exec("BEGIN IMMEDIATE");
  const session: DatabaseSession = {
    isPostgres: false,
    async queryRows<R>(query: string, ...parameters: unknown[]) {
      return sqlite!.prepare(query).all(...parameters as (string | number | bigint | null | Uint8Array)[]) as R[];
    },
    async queryOne<R>(query: string, ...parameters: unknown[]) {
      return sqlite!.prepare(query).get(...parameters as (string | number | bigint | null | Uint8Array)[]) as R | undefined;
    },
    async execute(query, parameters = [], returningId = false) {
      const statement = returningId ? `${query} RETURNING id` : query;
      const result = sqlite!.prepare(statement).run(...parameters as (string | number | bigint | null | Uint8Array)[]);
      return { changes: Number(result.changes), lastInsertRowid: Number(result.lastInsertRowid) };
    },
  };
  try {
    const result = await work(session);
    sqlite!.exec("COMMIT");
    return result;
  } catch (error) {
    sqlite!.exec("ROLLBACK");
    throw error;
  }
}
