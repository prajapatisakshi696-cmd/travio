"use client";

import { useState } from "react";
import Link from "next/link";

export default function LoginOtpPage() {
  const [input, setInput] = useState("");
  const [error, setError] = useState("");

  const handleGetOtp = () => {
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input);
    const isPhone = /^\d{10}$/.test(input);

    if (!isEmail && !isPhone) {
      setError("Enter a valid email or 10-digit phone number");
      return;
    }

    setError("OTP login is unavailable until authentication is configured.");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F5FBFA] px-4">
      <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-8 shadow-md">
        <Link
          href="/login-password"
          className="mb-4 inline-block text-sm font-medium text-[#173F4B] hover:underline"
        >
          ← Back
        </Link>

        <h1 className="mb-6 text-center text-3xl font-bold text-[#173F4B]">
          Login
        </h1>

        <label htmlFor="login-identifier" className="mb-2 block text-sm font-medium text-gray-700">
          Email or Mobile Number
        </label>
        <input
          id="login-identifier"
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter your email or phone number"
          className="mb-4 w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#173F4B] focus:ring-1 focus:ring-[#173F4B]"
        />

        {error && <p role="alert" className="mb-3 text-xs font-medium text-red-500">{error}</p>}

        <button
          type="button"
          onClick={handleGetOtp}
          className="w-full rounded-lg bg-[#173F4B] py-3 text-sm font-semibold text-white transition hover:bg-[#12323E]"
        >
          Get OTP
        </button>
      </div>
    </div>
  );
}
