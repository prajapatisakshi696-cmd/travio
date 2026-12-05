import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BadgeCheck, LockKeyhole, ShieldCheck, UserRoundCheck } from "lucide-react";

const trustPoints = [
  { icon: UserRoundCheck, title: "Verified traveler profiles", body: "Profile details and verification status are easy to review before you connect." },
  { icon: LockKeyhole, title: "Private conversations", body: "Keep trip planning and introductions in one place with in-app messaging." },
  { icon: ShieldCheck, title: "Plan with more confidence", body: "Use traveler reviews, shared plans, and clear trip details to make informed choices." },
];

export default function SafetyTrust() {
  return (
    <section className="safety-trust">
      <div className="safety-container">
        <div className="safety-content">
          <p className="safety-eyebrow"><ShieldCheck size={15}/> Travel with confidence</p>
          <h2>Good journeys begin with trust.</h2>
          <p className="safety-intro">Get to know the people and plans behind your next trip. Travio gives you useful details to help you connect and decide with confidence.</p>
          <div className="safety-points">
            {trustPoints.map(({icon: Icon,title,body})=><article key={title} className="safety-point">
              <div className="safety-icon"><Icon size={19}/></div>
              <div><h3>{title}</h3><p>{body}</p></div>
            </article>)}
          </div>
          <Link href="/support" className="safety-link">Learn about safe travel <ArrowUpRight size={16}/></Link>
        </div>
        <div className="safety-visual">
          <div className="safety-image"><Image src="/images/safety.jpg" alt="Travelers preparing for a safe and thoughtful journey" fill sizes="(max-width: 768px) 100vw, 560px" className="object-cover"/></div>
          <div className="safety-image-shade" aria-hidden="true"/>
          <div className="safety-image-caption"><span><BadgeCheck size={18}/></span><p><strong>Know who you travel with</strong><br/><small>Details that help you choose your crew.</small></p></div>
          <div className="safety-image-decoration" aria-hidden="true"><ShieldCheck size={50} strokeWidth={1}/></div>
        </div>
      </div>
    </section>
  );
}
