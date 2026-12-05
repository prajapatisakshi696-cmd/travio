import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Compass, HeartHandshake, MapPinned, ShieldCheck, Sparkles, UsersRound } from "lucide-react";

const features = [
  { title: "Trips made for you", description: "Build an itinerary around your budget, pace, and interests.", icon: Compass, tone: "teal" },
  { title: "People you’ll click with", description: "Meet travelers who share your travel style and plans.", icon: HeartHandshake, tone: "blue" },
  { title: "Travel with confidence", description: "Verified profiles and community insights help you plan with care.", icon: ShieldCheck, tone: "gold" },
  { title: "A community that travels", description: "Share ideas, discover group trips, and learn from locals.", icon: UsersRound, tone: "violet" },
];

const photos = [
  { src: "/images/travel.png", alt: "A scenic travel destination", className: "feature-photo-main" },
  { src: "/images/couple.png", alt: "Travelers exploring together", className: "feature-photo-top" },
  { src: "/images/flight.png", alt: "An airplane ready for a journey", className: "feature-photo-bottom" },
];

export default function KeyFeatures() {
  return (
    <section className="key-features-section">
      <div className="key-features-inner">
        <div className="key-features-heading">
          <p className="key-features-eyebrow"><Sparkles size={14}/> The Travio difference</p>
          <h2>More than a trip.<br/><span>A better way to travel.</span></h2>
          <p className="key-features-intro">Everything you need to plan thoughtfully, meet your people, and make every journey feel your own.</p>
        </div>

        <div className="key-features-layout">
          <div className="key-features-grid">
            {features.map(({title,description,icon:Icon,tone}, index) => <article key={title} className="key-feature-card">
              <div className={`key-feature-icon ${tone}`}><Icon size={21} strokeWidth={1.8}/></div>
              <span className="key-feature-number">0{index + 1}</span>
              <h3>{title}</h3>
              <p>{description}</p>
              <span className="key-feature-line"/>
            </article>)}
          </div>

          <div className="key-features-visual">
            <div className="feature-image-grid">
              {photos.map((photo) => <div key={photo.src} className={`feature-photo ${photo.className}`}><Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 900px) 45vw, 320px" className="object-cover"/></div>)}
              <div className="feature-image-stamp"><MapPinned size={17}/><span>Made for<br/>the journey</span></div>
            </div>
            <div className="feature-note"><span className="feature-note-icon"><UsersRound size={17}/></span><p><strong>Find your travel crew</strong><br/><span>Good places are even better together.</span></p><Link href="/community" aria-label="Explore the Travio community"><ArrowUpRight size={18}/></Link></div>
          </div>
        </div>
      </div>
    </section>
  );
}
