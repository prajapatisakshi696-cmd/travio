import Image from "next/image";
import type { agency } from "../data/agencyData";

interface Props {
  agency: typeof agency;
}

export default function AgencyBanner({ agency }: Props) {
  return (
    <section className="editorial-hero">
      <Image src={agency.banner} alt="Travel destination" fill priority className="hero-image" />
      <div className="hero-gradient" />
      <div className="hero-content">
        <div className="trust-badges"><span className="trust-badge">Sample agency profile</span></div>
        <h1>{agency.name}</h1>
        <p className="hero-location">{agency.location}</p>
        <p className="hero-description">{agency.about}</p>
        {agency.rating > 0 && (
          <div className="rating-badge mx-2">
            <span className="star">★</span>
            <span className="rating-value">{agency.rating}</span>
            <span className="rating-text">({agency.reviewsCount} reviews)</span>
          </div>
        )}
        <a href="#agency-contact" className="hero-cta">Contact Agency</a>
      </div>
    </section>
  );
}
