import { randomBytes } from "node:crypto";
import { mkdirSync } from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import { neon } from "@neondatabase/serverless";

const connectionString = process.env.DATABASE_URL || process.env.POSTGRES_URL;
const today = new Date();
const dateAfter = days => {
  const date = new Date(today);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
};

const demos = [
  {
    name: "Aarav Mehta (Demo host)", email: "aarav.demo@demo.travio.invalid",
    title: "Coastal Days in Goa", destination: "Goa, India", start: 35, end: 40, group: 5, image: "/images/goa.jpg",
    activities: [{ activity: "Sunset walk at Candolim Beach", date: dateAfter(35) }, { activity: "Old Goa heritage walk", date: dateAfter(37) }, { activity: "Local market and seafood trail", date: dateAfter(39) }],
  },
  {
    name: "Diya Kapoor (Demo host)", email: "diya.demo@demo.travio.invalid",
    title: "Jaipur: Forts, Food & Pink City", destination: "Jaipur, India", start: 48, end: 52, group: 4, image: "/Jaipur.jpg",
    activities: [{ activity: "Amber Fort visit", date: dateAfter(48) }, { activity: "Pink City walking tour", date: dateAfter(49) }, { activity: "Hawa Mahal and local food", date: dateAfter(51) }],
  },
  {
    name: "Kabir Sharma (Demo host)", email: "kabir.demo@demo.travio.invalid",
    title: "Mountain Trails: Manali & Kasol", destination: "Manali and Kasol, India", start: 62, end: 68, group: 6, image: "/Manali.jpg",
    activities: [{ activity: "Old Manali café stroll", date: dateAfter(62) }, { activity: "Solang Valley day trip", date: dateAfter(64) }, { activity: "Riverside walk in Kasol", date: dateAfter(67) }],
  },
  {
    name: "Anaya Nair (Demo host)", email: "anaya.demo@demo.travio.invalid",
    title: "Kerala Backwaters & Coast", destination: "Kochi and Alleppey, India", start: 76, end: 82, group: 5, image: "/Kochi.jpg",
    activities: [{ activity: "Fort Kochi heritage walk", date: dateAfter(76) }, { activity: "Alleppey backwater boat ride", date: dateAfter(79) }, { activity: "Beachside sunset evening", date: dateAfter(81) }],
  },
  {
    name: "Ishaan Roy (Demo host)", email: "ishaan.demo@demo.travio.invalid",
    title: "Bali Island Escape", destination: "Bali, Indonesia", start: 91, end: 98, group: 6, image: "/images/bali-banner.jpg",
    activities: [{ activity: "Ubud art and market walk", date: dateAfter(91) }, { activity: "Waterfall and rice terrace day", date: dateAfter(94) }, { activity: "Coastal sunset picnic", date: dateAfter(97) }],
  },
];

const schema = `
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE, password_hash TEXT NOT NULL,
    password_salt TEXT NOT NULL, created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );
  CREATE TABLE IF NOT EXISTS trips (
    id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title TEXT NOT NULL, destination TEXT NOT NULL, start_date TEXT NOT NULL, end_date TEXT NOT NULL,
    status TEXT NOT NULL CHECK (status IN ('upcoming', 'ongoing', 'past')),
    max_travelers INTEGER NOT NULL DEFAULT 4, image TEXT NOT NULL,
    activities_json TEXT NOT NULL DEFAULT '[]', created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );`;

async function seedPostgres() {
  const sql = neon(connectionString);
  await sql.query(`CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY, name TEXT NOT NULL, email TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL, password_salt TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
  )`);
  await sql.query(`CREATE TABLE IF NOT EXISTS trips (
    id SERIAL PRIMARY KEY, user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title TEXT NOT NULL, destination TEXT NOT NULL, start_date TEXT NOT NULL, end_date TEXT NOT NULL,
    status TEXT NOT NULL CHECK (status IN ('upcoming', 'ongoing', 'past')),
    max_travelers INTEGER NOT NULL DEFAULT 4, image TEXT NOT NULL,
    activities_json TEXT NOT NULL DEFAULT '[]', created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
  )`);
  await sql.query("ALTER TABLE trips ADD COLUMN IF NOT EXISTS max_travelers INTEGER NOT NULL DEFAULT 4");

  let inserted = 0;
  for (const demo of demos) {
    let [user] = await sql.query("SELECT id FROM users WHERE email = $1", [demo.email]);
    if (!user) {
      const [created] = await sql.query(
        "INSERT INTO users (name, email, password_hash, password_salt) VALUES ($1, $2, $3, $4) RETURNING id",
        [demo.name, demo.email, randomBytes(64).toString("hex"), randomBytes(16).toString("hex")],
      );
      user = created;
    }
    const existing = await sql.query("SELECT id FROM trips WHERE user_id = $1 AND title = $2", [user.id, demo.title]);
    if (existing.length) continue;
    await sql.query(
      `INSERT INTO trips (user_id, title, destination, start_date, end_date, status, max_travelers, image, activities_json)
       VALUES ($1, $2, $3, $4, $5, 'upcoming', $6, $7, $8)`,
      [user.id, demo.title, demo.destination, dateAfter(demo.start), dateAfter(demo.end), demo.group, demo.image, JSON.stringify(demo.activities)],
    );
    inserted += 1;
  }
  return inserted;
}

function seedSqlite() {
  const databasePath = process.env.TRAVIO_AUTH_DB_PATH || path.join(process.cwd(), ".data", "travio.sqlite");
  mkdirSync(path.dirname(databasePath), { recursive: true });
  const db = new DatabaseSync(databasePath);
  db.exec(schema);
  const tripColumns = db.prepare("PRAGMA table_info(trips)").all();
  if (!tripColumns.some(column => column.name === "max_travelers")) {
    db.exec("ALTER TABLE trips ADD COLUMN max_travelers INTEGER NOT NULL DEFAULT 4");
  }
  const findUser = db.prepare("SELECT id FROM users WHERE email = ?");
  const insertUser = db.prepare("INSERT INTO users (name, email, password_hash, password_salt) VALUES (?, ?, ?, ?)");
  const findTrip = db.prepare("SELECT id FROM trips WHERE user_id = ? AND title = ?");
  const insertTrip = db.prepare(`
    INSERT INTO trips (user_id, title, destination, start_date, end_date, status, max_travelers, image, activities_json)
    VALUES (?, ?, ?, ?, ?, 'upcoming', ?, ?, ?)
  `);
  let inserted = 0;
  db.exec("BEGIN");
  try {
    for (const demo of demos) {
      let user = findUser.get(demo.email);
      if (!user) {
        const result = insertUser.run(demo.name, demo.email, randomBytes(64).toString("hex"), randomBytes(16).toString("hex"));
        user = { id: Number(result.lastInsertRowid) };
      }
      if (findTrip.get(user.id, demo.title)) continue;
      insertTrip.run(user.id, demo.title, demo.destination, dateAfter(demo.start), dateAfter(demo.end), demo.group, demo.image, JSON.stringify(demo.activities));
      inserted += 1;
    }
    db.exec("COMMIT");
  } catch (error) {
    db.exec("ROLLBACK");
    db.close();
    throw error;
  }
  db.close();
  return inserted;
}

const inserted = connectionString ? await seedPostgres() : seedSqlite();
console.log(`Added ${inserted} demo trips. Existing demo trips were left unchanged.`);
console.log(connectionString ? "Database: configured Postgres." : "Database: local SQLite.");
