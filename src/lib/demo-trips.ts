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

/** Creates stable sample trips once, on demand, so a fresh deployment is not empty. */
export async function ensureDemoTrips() {
  await runDbTransaction(async db => {
    for (const demo of demos) {
      await db.execute(`INSERT INTO users (name, email, password_hash, password_salt) VALUES (?, ?, ?, ?)
        ON CONFLICT (email) DO NOTHING`, [
        `${demo.host} (Sample host)`, demo.email, randomBytes(64).toString("hex"), randomBytes(16).toString("hex"),
      ]);
      const host = await db.queryOne<{ id: number }>("SELECT id FROM users WHERE email = ?", demo.email);
      if (!host) continue;

      // Attach the marker to trips previously created by the manual seed script.
      await db.execute("UPDATE trips SET demo_key = ? WHERE user_id = ? AND title = ? AND demo_key IS NULL", [demo.key, host.id, demo.title]);
      const existing = await db.queryOne<{ id: number; start_date: string; places_reserved: number }>(
        "SELECT id, start_date, places_reserved FROM trips WHERE demo_key = ?", demo.key);
      const startDate = dateAfter(demo.start);
      const endDate = dateAfter(demo.end);
      const activities = activitiesFor(demo.activities, demo.start, demo.end);
      if (existing) {
        if (existing.start_date < dateAfter(0) && Number(existing.places_reserved) === 0) {
          await db.execute(`UPDATE trips SET start_date = ?, end_date = ?, status = 'upcoming', activities_json = ?, updated_at = CURRENT_TIMESTAMP
            WHERE id = ?`, [startDate, endDate, JSON.stringify(activities), existing.id]);
        }
        continue;
      }

      await db.execute(`INSERT INTO trips
        (user_id, title, destination, start_date, end_date, status, max_travelers, places_reserved, demo_key, image, activities_json)
        VALUES (?, ?, ?, ?, ?, 'upcoming', ?, 0, ?, ?, ?)
        ON CONFLICT (demo_key) DO NOTHING`, [
        host.id, demo.title, demo.destination, startDate, endDate, demo.group, demo.key, demo.image, JSON.stringify(activities),
      ]);
    }
  });
}
