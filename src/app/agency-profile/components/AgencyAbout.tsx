interface Props {
  agency: any;
}

export default function AgencyAbout({ agency }: Props) {
  return (
    <div className="about-section">
  <h2>About the Agency</h2>

  <p className="mt-2">
    Group F explorers is a premium travel agency offering carefully curated
    domestic and international travel experiences.
  </p>

  <div className="mt-5">
    <h3 className="mb-1">Experience</h3>
    <p>
      10+ years in curated travel planning
    </p>
  </div>

  <div className="mt-4">
    <h3 className="mb-1">Travel Philosophy</h3>
    <p>
      Travel with comfort, authenticity, and purpose
    </p>
  </div>
</div>
  );
}
