import type { agency } from "../data/agencyData";

interface Props {
  agency: typeof agency;
}

export default function AgencyAbout({ agency }: Props) {
  return (
    <div className="about-section">
  <h2>About the Agency</h2>

  <p className="mt-2">
    {agency.about}
  </p>

  <div className="mt-5">
    <h3 className="mb-1">Experience</h3>
    <p>
      {agency.experience}
    </p>
  </div>

  <div className="mt-4">
    <h3 className="mb-1">Travel Philosophy</h3>
    <p>
      {agency.philosophy}
    </p>
  </div>
</div>
  );
}
