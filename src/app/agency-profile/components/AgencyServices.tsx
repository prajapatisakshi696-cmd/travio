import { whyChooseUs } from "../data/agencyData";

interface Props {
  services: string[];
}

export default function AgencyServices({ services }: Props) {
  return (
    <section className="services-section">
      <h2>Services & Specializations</h2>

      <div className="services-grid">
        {services.map((s) => (
          <div key={s} className="service-card">
            {s}
          </div>
        ))}
      </div>
    </section>
  );
}
