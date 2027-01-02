"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { Mail, Map, Compass, LifeBuoy, UserRound } from "lucide-react";

type ProfileUser = { name: string; email: string };

export default function UserProfilePage() {
  const [user, setUser] = useState<ProfileUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  const loadProfile = useCallback(async () => {
    setIsLoading(true);
    setHasError(false);
    try {
      const response = await fetch("/api/auth/me", { cache: "no-store" });
      if (!response.ok) throw new Error("Could not load profile");
      const { user: currentUser } = await response.json();
      setUser(currentUser);
    } catch {
      setHasError(true);
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- async API response populates profile state.
    void loadProfile();
  }, [loadProfile]);

  if (isLoading) {
    return (
      <main className="mx-auto mt-12 max-w-4xl px-4 py-20 sm:px-6" aria-live="polite">
        <div className="animate-pulse rounded-2xl bg-[#F5FBFA] p-12 text-center text-gray-500">Loading your profile…</div>
      </main>
    );
  }

  if (hasError) {
    return (
      <main className="mx-auto mt-12 max-w-xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-gray-900">We couldn’t load your profile</h1>
        <p className="mt-2 text-gray-600">Please check your connection and try again.</p>
        <button onClick={() => void loadProfile()} className="mt-6 rounded-lg bg-[#173F4B] px-5 py-3 font-semibold text-white hover:bg-[#12323E]">Try again</button>
      </main>
    );
  }

  if (!user) {
    return (
      <main className="mx-auto mt-12 max-w-xl px-4 py-20 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#F5FBFA] text-[#173F4B]"><UserRound size={30} /></div>
        <h1 className="mt-5 text-3xl font-bold text-[#173F4B]">Your profile</h1>
        <p className="mt-3 text-gray-600">Log in to see your account and travel profile.</p>
        <Link href="/login-password" className="mt-6 inline-flex rounded-lg bg-[#173F4B] px-5 py-3 font-semibold text-white hover:bg-[#12323E]">Log in</Link>
      </main>
    );
  }

  const initials = user.name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]?.toUpperCase()).join("") || "T";

  return (
    <main className="mx-auto mt-10 max-w-5xl px-4 pb-6 pt-6 sm:px-6">
      <p className="text-sm font-semibold uppercase tracking-widest text-[#173F4B]">Your account</p>
      <h1 className="mt-2 text-3xl font-bold text-gray-900 sm:text-4xl">My Profile</h1>
      <p className="mt-2 text-gray-600">Your Travio account and travel shortcuts in one place.</p>

      <section className="mt-8 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-9">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
          <div aria-hidden="true" className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-[#173F4B] text-2xl font-bold text-white">{initials}</div>
          <div className="min-w-0">
            <p className="text-sm font-medium text-[#173F4B]">TRAVIO MEMBER</p>
            <h2 className="mt-1 break-words text-2xl font-bold text-gray-900">{user.name}</h2>
            <p className="mt-2 flex items-center gap-2 break-all text-gray-600"><Mail size={17} className="shrink-0" />{user.email}</p>
          </div>
        </div>
        <div className="mt-7 border-t border-gray-100 pt-6">
          <h3 className="font-semibold text-gray-900">Account details</h3>
          <dl className="mt-4 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl bg-[#EAF5F3] p-4"><dt className="text-sm text-gray-500">Name</dt><dd className="mt-1 font-medium text-gray-900">{user.name}</dd></div>
            <div className="rounded-xl bg-[#EAF5F3] p-4"><dt className="text-sm text-gray-500">Email address</dt><dd className="mt-1 break-all font-medium text-gray-900">{user.email}</dd></div>
          </dl>
          <Link href="/user-profile/editProfile" className="mt-5 inline-flex rounded-xl bg-[#173F4B] px-5 py-3 font-semibold text-white transition hover:bg-[#12323E]">Edit profile</Link>
        </div>
      </section>

      <section className="mt-8 grid gap-4 sm:grid-cols-3" aria-label="Travel shortcuts">
        <Link href="/my-trips" className="group rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-[#173F4B] hover:shadow-md">
          <Map className="text-[#173F4B]" size={24} /><h2 className="mt-4 font-semibold text-gray-900">My Trips</h2><p className="mt-1 text-sm text-gray-600">View and manage your trip plans.</p>
        </Link>
        <Link href="/explore" className="group rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-[#173F4B] hover:shadow-md">
          <Compass className="text-[#173F4B]" size={24} /><h2 className="mt-4 font-semibold text-gray-900">Explore trips</h2><p className="mt-1 text-sm text-gray-600">Find your next travel experience.</p>
        </Link>
        <Link href="/support" className="group rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-[#173F4B] hover:shadow-md">
          <LifeBuoy className="text-[#173F4B]" size={24} /><h2 className="mt-4 font-semibold text-gray-900">Get support</h2><p className="mt-1 text-sm text-gray-600">Browse help and common questions.</p>
        </Link>
      </section>
    </main>
  );
}
