"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type Profile = {
  name: string; location: string; occupation: string; dateOfBirth: string; about: string; phone: string;
  interests: string[]; languages: string[];
  socialMedia: { instagram: string; facebook: string; twitter: string; website: string };
  emergencyContact: { name: string; relation: string; email: string; phone: string };
};
const blankProfile: Profile = { name: "", location: "", occupation: "", dateOfBirth: "", about: "", phone: "", interests: [], languages: [], socialMedia: { instagram: "", facebook: "", twitter: "", website: "" }, emergencyContact: { name: "", relation: "", email: "", phone: "" } };

export default function EditProfileForm() {
  const router = useRouter();
  const [profile, setProfile] = useState(blankProfile);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  useEffect(() => {
    let active = true;
    fetch("/api/profile", { cache: "no-store" }).then(async response => {
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not load profile.");
      if (active) setProfile({ ...blankProfile, ...data.profile });
    }).catch(error => { if (active) setMessage(error.message); }).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);
  const setField = (key: "name" | "location" | "occupation" | "dateOfBirth" | "about" | "phone", value: string) => setProfile(current => ({ ...current, [key]: value }));
  const setNested = (group: "socialMedia" | "emergencyContact", key: string, value: string) => setProfile(current => ({ ...current, [group]: { ...current[group], [key]: value } }));
  const fieldClass = "mt-1 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-teal-700 focus:ring-2 focus:ring-teal-100";
  const labelClass = "block text-sm font-medium text-slate-700";
  async function save(event: React.FormEvent) {
    event.preventDefault(); setSaving(true); setMessage("");
    const payload = profile;
    try {
      const response = await fetch("/api/profile", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not save profile.");
      setMessage("Profile saved."); router.refresh();
    } catch (error) { setMessage(error instanceof Error ? error.message : "Could not save profile."); }
    finally { setSaving(false); }
  }
  if (loading) return <p className="rounded-2xl bg-white p-8 text-slate-600 shadow-sm">Loading your profile…</p>;
  return <form onSubmit={save} className="space-y-6">
    <header><p className="text-sm font-semibold uppercase tracking-[.18em] text-teal-800">Your account</p><h1 className="mt-2 text-3xl font-bold text-slate-900">Edit profile</h1><p className="mt-2 text-slate-600">Your profile is saved to your Travio account.</p></header>
    <section className="grid gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:grid-cols-2">
      <h2 className="sm:col-span-2 text-lg font-semibold text-slate-900">About you</h2>
      {([ ["name", "Full name"], ["location", "Location"], ["occupation", "Occupation"], ["dateOfBirth", "Date of birth"], ["phone", "Phone"] ] as const).map(([key, label]) => <label key={key} className={labelClass}>{label}<input className={fieldClass} value={profile[key]} onChange={event => setField(key, event.target.value)} /></label>)}
      <label className={`${labelClass} sm:col-span-2`}>About<textarea className={fieldClass} rows={4} maxLength={1200} value={profile.about} onChange={event => setField("about", event.target.value)} /></label>
      <label className={labelClass}>Interests (comma separated)<input className={fieldClass} value={profile.interests.join(", ")} onChange={event => setProfile(current => ({ ...current, interests: event.target.value.split(",").map(item => item.trim()) }))} /></label>
      <label className={labelClass}>Languages (comma separated)<input className={fieldClass} value={profile.languages.join(", ")} onChange={event => setProfile(current => ({ ...current, languages: event.target.value.split(",").map(item => item.trim()) }))} /></label>
    </section>
    <section className="grid gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:grid-cols-2"><h2 className="sm:col-span-2 text-lg font-semibold text-slate-900">Social links</h2>{Object.keys(profile.socialMedia).map(key => <label className={labelClass} key={key}>{key}<input className={fieldClass} value={profile.socialMedia[key as keyof Profile["socialMedia"]]} onChange={event => setNested("socialMedia", key, event.target.value)} /></label>)}</section>
    <section className="grid gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:grid-cols-2"><h2 className="sm:col-span-2 text-lg font-semibold text-slate-900">Emergency contact</h2>{Object.keys(profile.emergencyContact).map(key => <label className={labelClass} key={key}>{key}<input className={fieldClass} value={profile.emergencyContact[key as keyof Profile["emergencyContact"]]} onChange={event => setNested("emergencyContact", key, event.target.value)} /></label>)}</section>
    {message && <p role="status" className="text-sm text-slate-700">{message}</p>}
    <div className="flex gap-3"><button disabled={saving} className="rounded-xl bg-[#173F4B] px-6 py-3 font-semibold text-white disabled:opacity-60">{saving ? "Saving…" : "Save profile"}</button><button type="button" onClick={() => router.push("/user-profile")} className="rounded-xl border border-slate-300 px-6 py-3 font-semibold text-slate-700">Cancel</button></div>
  </form>;
}
