"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, CalendarDays, CheckCircle2, MapPin, Users } from "lucide-react";
import type { TripData } from "@/app/searchProfile/components/TripCard";
import styles from "./TripDetails.module.css";

type TripDetails = TripData & { status: string; hasFlight: boolean; hasHotel: boolean; hasActivities: boolean };

export default function TripDetailsPage() {
  const params = useParams<{ id: string }>();
  const [trip, setTrip] = useState<TripDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [joining, setJoining] = useState(false);
  const [notice, setNotice] = useState("");
  const [requestState, setRequestState] = useState<"idle" | "requested" | "joined">("idle");

  const loadTrip = useCallback(async () => {
    setLoading(true); setError("");
    try {
      const response = await fetch(`/api/explore/trips/${params.id}`, { cache: "no-store" });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not load trip.");
      setTrip(data.trip);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not load trip.");
    } finally { setLoading(false); }
  }, [params.id]);

  // eslint-disable-next-line react-hooks/set-state-in-effect -- async API response populates trip details.
  useEffect(() => { void loadTrip(); }, [loadTrip]);

  async function joinTrip() {
    setJoining(true); setNotice("");
    try {
      const response = await fetch(`/api/explore/trips/${params.id}/join`, { method: "POST" });
      const data = await response.json();
      if (!response.ok) {
        setNotice(data.error || "Could not send your request.");
      } else if (data.status === "already-joined") {
        setRequestState("joined");
        setNotice("You have already joined this trip.");
      } else if (data.status === "already-requested") {
        setRequestState("requested");
        setNotice("Your request is already with the host.");
      } else {
        setRequestState("requested");
        setNotice("Your request was sent to the trip host.");
      }
    } catch { setNotice("Connection error. Please try again."); }
    finally { setJoining(false); }
  }

  const prettyDate = (value: string) => new Date(`${value}T00:00:00`).toLocaleDateString(undefined, { month: "long", day: "numeric", year: "numeric" });

  if (loading) return <main className={styles.state}><span className={styles.spinner}/><p>Loading trip details…</p></main>;
  if (error || !trip) return <main className={styles.state}><h1>Trip unavailable</h1><p>{error || "This trip could not be found."}</p><Link href="/explore"><ArrowLeft size={16}/> Back to explore</Link></main>;
  const places = Math.max(0, trip.maxTravelers - trip.participantCount - 1);

  return <main className={styles.page}>
    <Link href="/explore" className={styles.back}><ArrowLeft size={16}/> All trips</Link>
    <section className={styles.hero} style={{ backgroundImage: `linear-gradient(90deg,rgba(7,27,37,.77),rgba(7,27,37,.1)),url("${trip.image}")` }}>
      <div><span className={styles.location}><MapPin size={15}/>{trip.destination}</span><h1>{trip.tripName}</h1><p>Hosted by {trip.hostName}</p></div>
    </section>
    <div className={styles.content}>
      <section className={styles.mainColumn}>
        <div className={styles.facts}><div><CalendarDays/><span><small>TRAVEL DATES</small><strong>{prettyDate(trip.startDate)} – {prettyDate(trip.endDate)}</strong></span></div><div><Users/><span><small>GROUP SIZE</small><strong>{trip.participantCount + 1} joined · up to {trip.maxTravelers}</strong></span></div></div>
        <section className={styles.itinerary}><p className={styles.eyebrow}>THE PLAN</p><h2>Trip itinerary</h2>{trip.activities.length ? <ol>{trip.activities.map((item, index) => <li key={`${item.activity}-${index}`}><span className={styles.day}>{String(index + 1).padStart(2, "0")}</span><div><strong>{item.activity}</strong>{item.date && <small>{prettyDate(item.date)}</small>}</div></li>)}</ol> : <p className={styles.muted}>The host hasn’t added itinerary activities yet. Send a request to ask about the plan.</p>}</section>
      </section>
      <aside className={styles.sidebar}><p className={styles.eyebrow}>JOIN THIS JOURNEY</p><h2>Travel is better together.</h2><div className={styles.seats}><Users size={17}/><span><strong>{places} {places === 1 ? "place" : "places"} left</strong><small>Trip host reviews each request</small></span></div><button type="button" onClick={joinTrip} disabled={joining || places === 0 || requestState !== "idle"}>{joining ? "Sending request…" : places === 0 ? "Trip is full" : requestState === "joined" ? "Joined" : requestState === "requested" ? "Request sent" : "Request to join"}</button>{notice && <p className={styles.notice} role="status"><CheckCircle2 size={15}/>{notice}</p>}<p className={styles.finePrint}>You can review the details before requesting. Your request is sent directly to the host.</p></aside>
    </div>
  </main>;
}
