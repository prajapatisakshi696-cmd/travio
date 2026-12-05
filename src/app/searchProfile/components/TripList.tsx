import SearchProfile from "../page";

// Keep the legacy list entry point backed by the real, database-driven Explore page.
export default function TripList() {
  return <SearchProfile />;
}
