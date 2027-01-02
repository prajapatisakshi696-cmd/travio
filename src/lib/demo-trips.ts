import "server-only";

import { randomBytes } from "node:crypto";
import { runDbTransaction } from "@/lib/database";
import type { TripActivity } from "@/lib/trips";

const demos = [
  {
    key: "goa-coast-escape", host: "Aarav Mehta", email: "aarav.demo@demo.travio.invalid",
    title: "Coastal Days in Goa", destination: "Goa, India", start: 24, end: 29, group: 5, image: "/images/goa.jpg",
    activities: ["Sunset walk at Candolim Beach", "Old Goa heritage walk", "Local market and seafood trail"],
  },
  {
    key: "jaipur-pink-city", host: "Diya Kapoor", email: "diya.demo@demo.travio.invalid",
    title: "Jaipur: Forts, Food & Pink City", destination: "Jaipur, India", start: 38, end: 42, group: 4, image: "/Jaipur.jpg",
    activities: ["Amber Fort visit", "Pink City walking tour", "Hawa Mahal and local food"],
  },
  {
    key: "manali-mountain-trails", host: "Kabir Sharma", email: "kabir.demo@demo.travio.invalid",
    title: "Mountain Trails: Manali & Kasol", destination: "Manali and Kasol, India", start: 52, end: 58, group: 6, image: "/Manali.jpg",
    activities: ["Old Manali café stroll", "Solang Valley day trip", "Riverside walk in Kasol"],
  },
  {
    key: "kerala-backwaters", host: "Anaya Nair", email: "anaya.demo@demo.travio.invalid",
    title: "Kerala Backwaters & Coast", destination: "Kochi and Alleppey, India", start: 67, end: 73, group: 5, image: "/Kochi.jpg",
    activities: ["Fort Kochi heritage walk", "Alleppey backwater boat ride", "Beachside sunset evening"],
  },
  {
    key: "bali-island-escape", host: "Ishaan Roy", email: "ishaan.demo@demo.travio.invalid",
    title: "Bali Island Escape", destination: "Bali, Indonesia", start: 82, end: 89, group: 6, image: "/images/bali-banner.jpg",
    activities: ["Ubud art and market walk", "Waterfall and rice terrace day", "Coastal sunset picnic"],
  },
] as const;

function dateAfter(days: number) {
  const date = new Date();
  date.setUTCHours(0, 0, 0, 0);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

function activitiesFor(activities: readonly string[], start: number, end: number): TripActivity[] {
  const span = Math.max(1, end - start);
  return activities.map((activity, index) => ({ activity, date: dateAfter(start + Math.round(span * index / Math.max(activities.length - 1, 1))) }));
}

let initialization: Promise<void> | null = null;

/** Creates stable sample trips once per server instance, on demand. */
export function ensureDemoTrips(): Promise<void> {
  if (!initialization) {
    initialization = seedDemoTrips().catch(error => {
      initialization = null;
      throw error;
    });
  }
  return initialization;
}

async function seedDemoTrips() {
  await runDbTransaction(async db => {
    const userValues = demos.map(() => "(?, ?, ?, ?)").join(", ");
    const userParameters = demos.flatMap(demo => [
      `${demo.host} (Sample host)`, demo.email, randomBytes(64).toString("hex"), randomBytes(16).toString("hex"),
    ]);
    await db.execute(`INSERT INTO users (name, email, password_hash, password_salt) VALUES ${userValues}
      ON CONFLICT (email) DO NOTHING`, userParameters);

    const emails = demos.map(demo => demo.email);
    const hosts = await db.queryRows<{ id: number; email: string }>(
      `SELECT id, email FROM users WHERE email IN (${emails.map(() => "?").join(", ")})`, ...emails);
    const hostByEmail = new Map(hosts.map(host => [host.email, host.id]));
    const hostIds = demos.map(demo => hostByEmail.get(demo.email)).filter((id): id is number => id !== undefined);
    if (!hostIds.length) return;

    const existingRows = await db.queryRows<{ id: number; user_id: number; title: string; start_date: string; places_reserved: number; demo_key: string | null }>(
      `SELECT id, user_id, title, start_date, places_reserved, demo_key FROM trips WHERE user_id IN (${hostIds.map(() => "?").join(", ")})`, ...hostIds);
    const pendingInserts: (number | string)[] = [];
    const insertRows: string[] = [];
    for (const demo of demos) {
      const hostId = hostByEmail.get(demo.email);
      if (hostId === undefined) continue;
      const existing = existingRows.find(row => row.demo_key === demo.key || (row.user_id === hostId && row.title === demo.title));
      if (existing) {
        // Adopt trips made by the older manual seed command.
        if (!existing.demo_key) await db.execute("UPDATE trips SET demo_key = ? WHERE id = ? AND demo_key IS NULL", [demo.key, existing.id]);
        if (existing.start_date < dateAfter(0) && Number(existing.places_reserved) === 0) {
          await db.execute(`UPDATE trips SET start_date = ?, end_date = ?, status = 'upcoming', activities_json = ?, updated_at = CURRENT_TIMESTAMP
            WHERE id = ?`, [dateAfter(demo.start), dateAfter(demo.end), JSON.stringify(activitiesFor(demo.activities, demo.start, demo.end)), existing.id]);
        }
        continue;
      }

      insertRows.push("(?, ?, ?, ?, ?, 'upcoming', ?, 0, ?, ?, ?)");
      pendingInserts.push(hostId, demo.title, demo.destination, dateAfter(demo.start), dateAfter(demo.end), demo.group, demo.key, demo.image,
        JSON.stringify(activitiesFor(demo.activities, demo.start, demo.end)));
    }
    if (insertRows.length) {
      await db.execute(`INSERT INTO trips
        (user_id, title, destination, start_date, end_date, status, max_travelers, places_reserved, demo_key, image, activities_json)
        VALUES ${insertRows.join(", ")} ON CONFLICT (demo_key) DO NOTHING`, pendingInserts);
    }
    // Older builds auto-accepted sample trip joins. They have no real host to approve them,
    // so move those legacy rows back to pending instead of showing a false Joined state.
    await db.execute(`UPDATE trip_participants SET status = 'requested'
      WHERE status = 'accepted' AND trip_id IN (SELECT id FROM trips WHERE demo_key IS NOT NULL)`);
  });
}
