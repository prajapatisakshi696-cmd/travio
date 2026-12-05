"use client";

import { useRouter } from "next/navigation";
import { TiPencil } from "react-icons/ti";

export type ProfileAccount = {
  name: string;
  email: string;
};

export default function Main({ user }: { user: ProfileAccount }) {
  const router = useRouter();
  const initials = user.name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");

  return (
    <section className="mx-auto mt-6 w-[96%] rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-10">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-center gap-5 sm:gap-7">
          <div aria-hidden="true" className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-[#173F4B] text-2xl font-bold text-white sm:h-28 sm:w-28 sm:text-3xl">
            {initials || "T"}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-medium text-[#173F4B]">TRAVIO MEMBER</p>
            <h1 className="mt-1 truncate text-2xl font-bold text-gray-900 sm:text-3xl">{user.name}</h1>
            <p className="mt-2 break-all text-gray-600">{user.email}</p>
            <p className="mt-3 text-sm text-gray-500">Your travel profile and account details</p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => router.push("/user-profile/editProfile")}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#173F4B] px-5 py-3 font-semibold text-white transition hover:bg-[#12323E]"
        >
          <TiPencil size={20} />
          Edit Profile
        </button>
      </div>
    </section>
  );
}
