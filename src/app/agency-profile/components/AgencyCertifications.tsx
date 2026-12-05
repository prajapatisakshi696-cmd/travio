import { whyChooseUs } from "../data/agencyData";

interface Props {
  certifications: string[];
}

export default function AgencyCertifications({ certifications }: Props) {
  return (
    <section className="cert-section">
      <h2>Certifications & Awards</h2>

      <div className="cert-grid">
        {certifications.map((c) => (
          <div key={c} className="cert-card">
            <span className="cert-icon">✔</span>
            <span>{c}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
