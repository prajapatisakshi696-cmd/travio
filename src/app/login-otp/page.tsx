"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginOtpPage() {
  const router = useRouter(); const [email, setEmail] = useState(""); const [code, setCode] = useState(""); const [sent, setSent] = useState(false); const [error, setError] = useState(""); const [message, setMessage] = useState(""); const [loading, setLoading] = useState(false);
  async function requestCode() {
    setError(""); setMessage(""); setLoading(true);
    try { const response = await fetch("/api/auth/otp/request", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email }) }); const data = await response.json(); if (!response.ok) throw new Error(data.error || "Could not send a code."); setMessage(data.message); setSent(true); }
    catch (reason) { setError(reason instanceof Error ? reason.message : "Could not send a code."); } finally { setLoading(false); }
  }
  async function verifyCode(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError(""); setLoading(true);
    try { const response = await fetch("/api/auth/otp/verify", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, code }) }); const data = await response.json(); if (!response.ok) throw new Error(data.error || "Could not verify code."); router.push("/landing"); router.refresh(); }
    catch (reason) { setError(reason instanceof Error ? reason.message : "Could not verify code."); } finally { setLoading(false); }
  }
  return <div className="flex min-h-screen items-center justify-center bg-[#F5FBFA] px-4"><div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-8 shadow-md"><Link href="/login-password" className="mb-4 inline-block text-sm font-medium text-[#173F4B] hover:underline">← Back</Link><h1 className="mb-2 text-center text-3xl font-bold text-[#173F4B]">Email code login</h1><p className="mb-6 text-center text-sm text-slate-600">A 6-digit code expires in 10 minutes.</p><form onSubmit={event => { event.preventDefault(); if (sent) void verifyCode(event); else void requestCode(); }}><label htmlFor="otp-email" className="mb-2 block text-sm font-medium text-gray-700">Email</label><input id="otp-email" type="email" required autoComplete="email" value={email} onChange={event => { setEmail(event.target.value); setSent(false); }} className="mb-4 w-full rounded-lg border border-gray-300 px-4 py-3" placeholder="you@example.com" />{sent && <><label htmlFor="otp-code" className="mb-2 block text-sm font-medium text-gray-700">6-digit code</label><input id="otp-code" inputMode="numeric" pattern="[0-9]{6}" maxLength={6} required value={code} onChange={event => setCode(event.target.value)} className="mb-4 w-full rounded-lg border border-gray-300 px-4 py-3" /></>}{message && <p role="status" className="mb-3 text-sm text-emerald-700">{message}</p>}{error && <p role="alert" className="mb-3 text-sm text-red-600">{error}</p>}<button disabled={loading} className="w-full rounded-lg bg-[#173F4B] py-3 font-semibold text-white disabled:opacity-60">{loading ? "Please wait…" : sent ? "Verify and log in" : "Send login code"}</button></form>{sent && <button onClick={() => void requestCode()} disabled={loading} className="mt-3 w-full text-sm font-medium text-[#173F4B]">Resend code</button>}</div></div>;
}
