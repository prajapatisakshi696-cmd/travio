import Link from "next/link";
import { ArrowRight, Compass, UsersRound } from "lucide-react";

export default function JoinCommunity() {
  return (
    <section className="community-section">
      <div className="community-card">
        <div className="community-art" aria-hidden="true"><Compass size={126} strokeWidth={0.8}/><span><UsersRound size={26}/></span></div>
        <div className="community-copy">
          <p className="community-eyebrow">Better journeys, together</p>
          <h2 className="community-title">Your next trip starts with your people.</h2>
          <p className="community-subtitle">Meet thoughtful travelers, share ideas, and find a crew that matches the way you love to explore.</p>
          <div className="community-actions">
            <Link href="/signup-form" className="community-btn primary">Join the community <ArrowRight size={16}/></Link>
            <Link href="/explore" className="community-btn secondary">Explore trips</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
