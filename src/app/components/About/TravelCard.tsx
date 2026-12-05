import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin, Star, Users } from "lucide-react";
import styles from "./TravelCard.module.css";

type Traveler = { id: number; name: string; age: number; rating: number; image: string; location: string; trips?: number; responseRate?: number };

export default function TravelCard({ traveler }: { traveler: Traveler }) {
  return (
    <article className={styles.card}>
      <div className={styles.photo}>
        <Image src={traveler.image} alt={traveler.name} fill sizes="88px" className={styles.image} unoptimized />
      </div>
      <div className={styles.content}>
        <div className={styles.top}><h3>{traveler.name}, {traveler.age}</h3><span className={styles.rating}><Star size={11} fill="currentColor"/>{traveler.rating}</span></div>
        <p className={styles.location}><MapPin size={12}/>{traveler.location}</p>
        <div className={styles.bottom}><span><Users size={12}/>{traveler.trips} trips <i/> {traveler.responseRate}% reply rate</span><Link href="/explore" aria-label={`Explore trips with travelers like ${traveler.name}`} className={styles.action}><ArrowUpRight size={15}/></Link></div>
      </div>
    </article>
  );
}
