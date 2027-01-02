interface Props {
  stats: {
    trips: number;
    travelers: number;
    avgRating: number;
  };
}

export default function AgencyStats({ stats }: Props) {
  return (
    <section className="stats-bar mx-10">
      <div className="stat-item">
        <span className="stat-number">{stats.trips || "—"}</span>
        <span className="stat-label">Trips hosted</span>
      </div>

      <div className="divider" />

      <div className="stat-item">
        <span className="stat-number">{stats.travelers || "—"}</span>
        <span className="stat-label">Travelers</span>
      </div>

      <div className="divider" />

      <div className="stat-item">
        <span className="stat-number">{stats.avgRating || "—"}</span>
        <span className="stat-label">Average rating</span>
      </div>
    </section>
  );
}
