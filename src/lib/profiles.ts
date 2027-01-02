import "server-only";

import { queryOne, runDbTransaction } from "@/lib/database";
import type { PublicUser } from "@/lib/auth";

export type UserProfile = {
  name: string;
  location: string;
  occupation: string;
  dateOfBirth: string;
  about: string;
  phone: string;
  interests: string[];
  languages: string[];
  socialMedia: { instagram: string; facebook: string; twitter: string; website: string };
  emergencyContact: { name: string; relation: string; email: string; phone: string };
};

export function emptyProfile(name: string): UserProfile {
  return { name, location: "", occupation: "", dateOfBirth: "", about: "", phone: "", interests: [], languages: [], socialMedia: { instagram: "", facebook: "", twitter: "", website: "" }, emergencyContact: { name: "", relation: "", email: "", phone: "" } };
}

export async function getUserProfile(user: PublicUser): Promise<UserProfile> {
  const row = await queryOne<{ profile_json: string }>("SELECT profile_json FROM user_profiles WHERE user_id = ?", user.id);
  if (!row) return emptyProfile(user.name);
  try { return { ...emptyProfile(user.name), ...JSON.parse(row.profile_json) } as UserProfile; } catch { return emptyProfile(user.name); }
}

export async function saveUserProfile(userId: number, profile: UserProfile) {
  await runDbTransaction(async (db) => {
    await db.execute("UPDATE users SET name = ? WHERE id = ?", [profile.name, userId]);
    await db.execute(`INSERT INTO user_profiles (user_id, profile_json, updated_at) VALUES (?, ?, CURRENT_TIMESTAMP)
      ON CONFLICT (user_id) DO UPDATE SET profile_json = excluded.profile_json, updated_at = CURRENT_TIMESTAMP`, [userId, JSON.stringify(profile)]);
  });
}
