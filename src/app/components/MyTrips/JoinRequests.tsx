"use client";

import { useCallback, useEffect, useState } from "react";
import { Check, Clock3, MapPin, X } from "lucide-react";
import styles from "./JoinRequests.module.css";

type JoinRequest = { id: number; tripId: number; tripName: string; destination: string; travelerName: string; travelerEmail: string; status: "requested" | "accepted" | "declined"; createdAt: string };

export default function JoinRequests() {
  const [requests, setRequests] = useState<JoinRequest[]>([]);
  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState<number | null>(null);
  const load = useCallback(async () => {
    try {
      const response = await fetch("/api/trips/requests", { cache: "no-store" });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not load requests.");
      setRequests(Array.isArray(data.requests) ? data.requests : []);
    } catch (cause) { setError(cause instanceof Error ? cause.message : "Could not load requests."); }
  }, []);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- async fetch hydrates the request list.
  useEffect(() => { void load(); }, [load]);

  async function review(id: number, status: "accepted" | "declined") {
    setBusyId(id); setError("");
    try {
      const response = await fetch("/api/trips/requests", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id, status }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not update request.");
      setRequests(current => current.map(item => item.id === id ? { ...item, status } : item));
    } catch (cause) { setError(cause instanceof Error ? cause.message : "Could not update request."); }
    finally { setBusyId(null); }
  }

  if (!requests.length && !error) return null;
  return <section className={styles.section} aria-label="Trip join requests">
    <div className={styles.heading}><div><p>YOUR TRIPS</p><h2>Join requests</h2></div><span>{requests.filter(item => item.status === "requested").length} pending</span></div>
    {error && <p className={styles.error} role="alert">{error}</p>}
    <div className={styles.list}>{requests.map(item => <article className={styles.request} key={item.id}>
      <div className={styles.avatar}>{item.travelerName.slice(0, 1).toUpperCase()}</div><div className={styles.details}><strong>{item.travelerName}</strong><span>{item.travelerEmail}</span><small><MapPin size={12}/>{item.tripName} · {item.destination}</small></div>
      {item.status === "requested" ? <div className={styles.actions}><button type="button" disabled={busyId === item.id} onClick={() => void review(item.id, "accepted")}><Check size={14}/> Accept</button><button type="button" className={styles.decline} disabled={busyId === item.id} onClick={() => void review(item.id, "declined")}><X size={14}/> Decline</button></div> : <span className={`${styles.status} ${item.status === "accepted" ? styles.accepted : styles.declined}`}><Clock3 size={13}/>{item.status}</span>}
    </article>)}</div>
  </section>;
}
