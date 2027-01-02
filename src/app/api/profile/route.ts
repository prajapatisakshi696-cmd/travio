import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { findSessionUser, sessionCookieName } from "@/lib/auth";
import { getUserProfile, saveUserProfile, type UserProfile } from "@/lib/profiles";

export const runtime = "nodejs";

async function currentUser() {
  const token = (await cookies()).get(sessionCookieName)?.value;
  return token ? findSessionUser(token) : null;
}

export async function GET() {
  try {
    const user = await currentUser();
    if (!user) return NextResponse.json({ error: "Please log in." }, { status: 401 });
    return NextResponse.json({ profile: await getUserProfile(user) });
  } catch { return NextResponse.json({ error: "Profile storage is unavailable." }, { status: 503 }); }
}

export async function PUT(request: Request) {
  try {
    const user = await currentUser();
    if (!user) return NextResponse.json({ error: "Please log in." }, { status: 401 });
    const value = await request.json() as Partial<UserProfile>;
    const validText = (text: unknown, max = 300) => typeof text === "string" && text.length <= max;
    if (typeof value.name !== "string" || !validText(value.name, 80) || !value.name.trim() || !validText(value.location) || !validText(value.occupation, 100) || !validText(value.dateOfBirth, 20) || !validText(value.about, 1200) || !validText(value.phone, 40) || !Array.isArray(value.interests) || value.interests.length > 30 || !value.interests.every(item => validText(item, 60)) || !Array.isArray(value.languages) || value.languages.length > 20 || !value.languages.every(item => validText(item, 60))) {
      return NextResponse.json({ error: "Please check the profile fields and try again." }, { status: 400 });
    }
    const profile = value as UserProfile;
    for (const group of [profile.socialMedia, profile.emergencyContact]) {
      if (!group || typeof group !== "object" || Object.values(group).some(item => !validText(item, 200))) return NextResponse.json({ error: "Please check the profile fields and try again." }, { status: 400 });
    }
    await saveUserProfile(user.id, { ...profile, name: profile.name.trim() });
    return NextResponse.json({ profile });
  } catch { return NextResponse.json({ error: "Could not save your profile." }, { status: 503 }); }
}
