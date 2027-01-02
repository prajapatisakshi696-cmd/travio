"use client";
import Link from "next/link";
import { useState } from "react";

export default function ForgotPassword() {
  const [email, setEmail] = useState(""); const [message, setMessage] = useState(""); const [error, setError] = useState(""); const [loading, setLoading] = useState(false);
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); setLoading(true); setError(""); setMessage("");
    try { const response = await fetch("/api/auth/password-reset/request", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email }) }); const data = await response.json(); if (!response.ok) throw new Error(data.error || "Could not send reset link."); setMessage(data.message); }
    catch (reason) { setError(reason instanceof Error ? reason.message : "Could not send reset link."); } finally { setLoading(false); }
  }
  return <div className="page-container"><div className="auth-card"><h1 className="page-title">Forgot password</h1><p className="mb-5 text-sm text-slate-600">We’ll email a secure reset link if the account exists.</p><form onSubmit={submit}><label className="text-sm font-medium" htmlFor="email">Email</label><input id="email" type="email" required autoComplete="email" value={email} onChange={event => setEmail(event.target.value)} className="mb-4 mt-1 w-full rounded-lg border p-3" placeholder="you@example.com" />{error && <p role="alert" className="mb-3 text-sm text-red-600">{error}</p>}{message && <p role="status" className="mb-3 text-sm text-emerald-700">{message}</p>}<button disabled={loading} className="btn-primary mt-2">{loading ? "Sending…" : "Send reset link"}</button></form><p className="mt-5 text-center text-sm"><Link href="/login-password" className="font-medium text-primary hover:underline">Back to login</Link></p></div></div>;
}
