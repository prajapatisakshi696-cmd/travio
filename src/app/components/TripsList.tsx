import TripCard from "./TripCard";

const trips = [
  {
    id: 1,
    title: " Manali Tourism",
    location: "Manali, India",
    date: "Jan 3 – Jan 10, 2026",
    travelers: 9,
    image: "/photos/photo2.jpg",
  },
  {
    id: 2,
    title: "Goa Tourism",
    location: "Goa, India",
    date: "Jan 15– Jan 21, 2026",
    travelers: 7,
    image: "/photos/photo1.jpg",
  },
];

export default function TripsList() {
  return (
    <div className="space-y-6">
      {trips.map((trip) => (
        <TripCard key={trip.id} ShowJoinTrip={false} {...trip} />
      ))}
    </div>
  );
}
