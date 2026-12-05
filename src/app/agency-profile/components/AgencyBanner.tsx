import Image from "next/image";

interface Props {
  agency: any;
}

export default function AgencyBanner({ agency }: Props) {
  return (
    <section className="editorial-hero">
      <Image
        src={agency.banner}
        alt="Agency cover"
        fill
        priority
        className="hero-image"
      />

      <div className="hero-gradient" />

      <div className="hero-content">
        <div className="trust-badges">
             <span className="trust-badge verified">
             ✔ Verified
             </span>
             <span className="trust-badge trusted">
               ★ Trusted Partner
             </span>
        </div>

        <h1>{agency.name}</h1>
        <p className="hero-location">{agency.location}</p>

        <p className="hero-description">
          Curated journeys designed with trust, comfort, and unforgettable
          experiences at the core.
        </p>

        <div className="rating-badge mx-2">
            <span className="star">★</span>
            <span className="rating-value">4.9</span>
            <span className="rating-text">(12,340 reviews)</span>
        </div>

        <button className="hero-cta">
          Contact Agency
        </button>
      </div>
    </section>
  );
}
