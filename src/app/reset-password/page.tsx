"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";

function ResetPasswordForm() {
  const params = useSearchParams(); const token = params.get("token") || "";
  const [password, setPassword] = useState(""); const [error, setError] = useState(""); const [done, setDone] = useState(false); const [loading, setLoading] = useState(false);
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); setLoading(true); setError("");
    try { const response = await fetch("/api/auth/password-reset/complete", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ token, password }) }); const data = await response.json(); if (!response.ok) throw new Error(data.error || "Could not reset password."); setDone(true); }
    catch (reason) { setError(reason instanceof Error ? reason.message : "Could not reset password."); } finally { setLoading(false); }
  }
  return <div className="page-container"><div className="auth-card"><h1 className="page-title">Set a new password</h1>{done ? <><p className="mb-5 text-sm text-emerald-700">Password updated. Log in with your new password.</p><Link href="/login-password" className="btn-primary inline-block">Go to login</Link></> : <form onSubmit={submit}><label htmlFor="password" className="text-sm font-medium">New password</label><input id="password" type="password" minLength={8} maxLength={200} required autoComplete="new-password" value={password} onChange={event => setPassword(event.target.value)} className="mb-4 mt-1 w-full rounded-lg border p-3" />{error && <p role="alert" className="mb-3 text-sm text-red-600">{error}</p>}<button disabled={loading || !token} className="btn-primary">{loading ? "Updating…" : "Update password"}</button>{!token && <p className="mt-3 text-sm text-red-600">This reset link has no token. Request another link.</p>}</form>}</div></div>;
}

export default function ResetPassword() { return <Suspense fallback={<div className="page-container"><div className="auth-card">Loading…</div></div>}><ResetPasswordForm /></Suspense>; }
