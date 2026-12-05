import Link from "next/link";
import { ArrowRight, ArrowUpRight, MapPinned, ShieldCheck, Sparkles, UsersRound } from "lucide-react";
import styles from "./Features.module.css";

const features = [
  { title: "Find your kind of traveler", description: "Discover people with similar interests, budgets, and travel styles.", icon: Sparkles, tag: "Better matches", tone: "teal" },
  { title: "Profiles with more context", description: "Review traveler details and shared interests before you connect.", icon: ShieldCheck, tag: "Travel confidently", tone: "blue" },
  { title: "Trips that fit your plans", description: "Create or join itineraries that work for your dates and destination.", icon: MapPinned, tag: "Your own pace", tone: "gold" },
  { title: "A community to explore with", description: "Share ideas, get inspired, and make room for new connections.", icon: UsersRound, tag: "Go together", tone: "violet" },
] as const;

export default function Features() {
  return (
    <section id="why-travio" className={styles.section}>
      <div className={styles.inner}>
        <header className={styles.heading}>
          <p className={styles.eyebrow}><Sparkles size={14}/> Travel, made more personal</p>
          <h2>Why choose <span>Travio?</span></h2>
          <p>Thoughtful tools and a welcoming community help make planning feel just as good as the trip.</p>
        </header>
        <div className={styles.grid}>
          {features.map(({title,description,icon: Icon,tag,tone}, index)=><article className={styles.card} key={title}>
            <div className={styles.cardTop}><span className={`${styles.icon} ${styles[tone]}`}><Icon size={21}/></span><span className={styles.index}>0{index+1}</span></div>
            <h3>{title}</h3>
            <p>{description}</p>
            <div className={styles.cardBottom}><span>{tag}</span><span className={styles.arrow}><ArrowUpRight size={16}/></span></div>
          </article>)}
        </div>
        <div className={styles.bottom}><span>Ready to find your next adventure?</span><Link href="/explore">Explore trips <ArrowRight size={15}/></Link></div>
      </div>
    </section>
  );
}
