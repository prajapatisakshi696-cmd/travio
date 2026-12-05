import Link from "next/link";
import { ArrowRight, Globe2, HeartHandshake, MapPin, ShieldCheck, Users } from "lucide-react";
import SimilarTravelers from "../components/About/SimilarTravelers";
import TripsList from "../components/TripsList";
import styles from "./Community.module.css";

const highlights = [
  { icon: Users, label: "Find your crew" },
  { icon: MapPin, label: "Local insights" },
  { icon: ShieldCheck, label: "Travel with confidence" },
];

export default function CommunityPage() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroOrbit} aria-hidden="true" />
        <div className={styles.heroGlow} aria-hidden="true" />
        <div className={styles.heroCopy}>
          <p className={styles.heroEyebrow}><Globe2 size={15}/> Travio community</p>
          <h1>Good trips start with good people.</h1>
          <p className={styles.heroText}>Meet thoughtful travelers, share local knowledge, and find a crew for the places you want to see.</p>
          <div className={styles.heroActions}>
            <Link href="/signup-form" className={styles.primaryButton}>Join the community <ArrowRight size={15}/></Link>
            <Link href="/explore" className={styles.secondaryButton}>Browse trips</Link>
          </div>
        </div>
        <HeartHandshake className={styles.heroIcon} size={150} strokeWidth={1}/>
        <div className={styles.highlights}>
          {highlights.map(({icon: Icon,label})=><span key={label}><i><Icon size={14}/></i>{label}</span>)}
        </div>
      </section>

      <SimilarTravelers />
      <section className={styles.tripsSection}>
        <div className={styles.tripsHeading}><div><p>Go together</p><h2>Trips to share</h2><span>Find an open itinerary and make it your next story.</span></div><Link href="/explore">See all trips <ArrowRight size={15}/></Link></div>
        <TripsList />
      </section>
    </main>
  );
}
