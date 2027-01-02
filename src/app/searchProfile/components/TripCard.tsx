"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, CalendarDays, MapPin, Sparkles, Users } from "lucide-react";
import styles from "./TripCard.module.css";

export type TripData = {
  id: string;
  destination: string;
  tripName: string;
  startDate: string;
  endDate: string;
  image: string;
  activities: { activity: string; date: string }[];
  maxTravelers: number;
  hostName: string;
  participantCount: number;
  isDemo: boolean;
};

export default function TripCard({ data }: { data: TripData }) {
  const [joining, setJoining] = useState(false);
  const [message, setMessage] = useState("");
  const [requestState, setRequestState] = useState<"idle" | "requested" | "joined">("idle");
  const remaining = Math.max(0, data.maxTravelers - data.participantCount - 1);

  async function requestJoin() {
    setJoining(true);
    setMessage("");
    try {
      const response = await fetch(`/api/explore/trips/${data.id}/join`, { method: "POST" });
      const result = await response.json();
      if (response.status === 401) {
        setMessage("Please sign in before requesting to join.");
      } else if (!response.ok) {
        setMessage(result.error || "Could not send your request.");
      } else if (result.status === "already-joined") {
        setRequestState("joined");
        setMessage("You have already joined this trip.");
      } else if (result.status === "already-requested") {
        setRequestState("requested");
        setMessage("Your request is already with the host.");
      } else if (result.status === "joined") {
        setRequestState("joined");
        setMessage("You joined this sample trip. It is now in My Trips.");
      } else {
        setRequestState("requested");
        setMessage("Request sent to the trip host.");
      }
    } catch {
      setMessage("Connection error. Please try again.");
    } finally {
      setJoining(false);
    }
  }

  const date = (value: string) => new Date(`${value}T00:00:00`).toLocaleDateString(undefined, { month: "short", day: "numeric" });

  return <article className={styles.card}>
    <Link className={styles.cover} href={`/trips/${data.id}`} style={{ backgroundImage: `linear-gradient(180deg,transparent 35%,rgba(7,28,39,.76)),url("${data.image}")` }} aria-label={`View ${data.tripName}`}>
      {data.isDemo && <span className={styles.sample}><Sparkles size={12}/> Sample trip</span>}
      <span className={styles.destination}><MapPin size={13}/>{data.destination}</span>
      <span className={styles.open}>{remaining} {remaining === 1 ? "place" : "places"} left</span>
    </Link>
    <div className={styles.body}>
      <div className={styles.host}>HOSTED BY <strong>{data.hostName}</strong></div>
      <h3><Link href={`/trips/${data.id}`}>{data.tripName}</Link></h3>
      <div className={styles.meta}><span><CalendarDays size={14}/>{date(data.startDate)} – {date(data.endDate)}</span><span><Users size={14}/>{data.participantCount + 1}/{data.maxTravelers} travelers</span></div>
      <div className={styles.tags}>{data.activities.slice(0, 3).map(({ activity }) => <span key={activity}>{activity}</span>)}{data.activities.length > 3 && <span>+{data.activities.length - 3}</span>}</div>
      {message && <p className={styles.message} role="status">{message}</p>}
      <div className={styles.actions}><Link className={styles.details} href={`/trips/${data.id}`}>Trip details <ArrowUpRight size={15}/></Link><button type="button" onClick={requestJoin} disabled={joining || remaining === 0 || requestState !== "idle"}>{joining ? "Sending…" : requestState === "joined" ? "Joined" : requestState === "requested" ? "Request sent" : "Request to join"}</button></div>
    </div>
  </article>;
}
