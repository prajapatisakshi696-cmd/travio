import TripCard from "./TripCard";

const trips = [
  {
    id: 1,
    title: "Goa Tourism",
    location: "Goa, India",
    date: "Jan 3 – Jan 10, 2026",
    travelers: 9,
    image: "/photos/photo1.jpg",
  },
  {
    id: 2,
    title: "Dubai Tourism",
    location: "Dubai, UAE",
    date: "Jan 15– Jan 21, 2026",
    travelers: 7,
    image: "/photos/Dubai.jpg",
  },
  {
    id: 3,
    title: "Jaipur Tourism",
    location: "Jaipur, India",
    date: "Jan 26– Jan 31, 2026",
    travelers: 7,
    image: "/photos/photo3.jpg",
  },
];

export default function UpcomingList() {
  return (
    <div className="space-y-6">
      {trips.map((trip) => (
        <TripCard key={trip.id} ShowJoinTrip={true} {...trip} />
      ))}
    </div>
  );
}
