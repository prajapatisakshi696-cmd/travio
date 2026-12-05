import Image from "next/image";
import { ArrowUpRight, CalendarDays, Compass, Hotel, Plane } from "lucide-react";
import styles from "./TripCard.module.css";

type TripStatus = "all" | "upcoming" | "ongoing" | "past" | "drafts";
interface Trip { id:string; destination:string; tripName:string; startDate:string; endDate:string; status:TripStatus; image:string; hasFlight:boolean; hasHotel:boolean; hasActivities:boolean; }

const statusLabels: Record<string,string> = { upcoming:"Upcoming",ongoing:"In progress",past:"Completed",drafts:"Draft" };

export function TripCard({trip}:{trip:Trip}) {
  const date = (value:string) => new Date(`${value}T12:00:00`).toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"});
  return <article className={styles.card}>
    <div className={styles.cover}><Image src={trip.image} alt={`${trip.destination} trip`} fill sizes="(max-width:640px) 100vw,(max-width:1000px) 50vw,33vw"/><div className={styles.scrim}/><span className={`${styles.status} ${styles[trip.status]}`}>{statusLabels[trip.status]}</span><div className={styles.coverText}><p>{trip.destination}</p><h3>{trip.tripName}</h3></div></div>
    <div className={styles.body}><p className={styles.dates}><CalendarDays size={15}/>{date(trip.startDate)} <span>—</span> {date(trip.endDate)}</p><div className={styles.services}><span className={trip.hasFlight?styles.included:styles.unavailable}><Plane size={14}/>Flight</span><span className={trip.hasHotel?styles.included:styles.unavailable}><Hotel size={14}/>Stay</span><span className={trip.hasActivities?styles.included:styles.unavailable}><Compass size={14}/>Activities</span></div><button type="button" className={styles.openTrip}>Open trip <ArrowUpRight size={15}/></button></div>
  </article>;
}
