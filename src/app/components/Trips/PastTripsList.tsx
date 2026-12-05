import TripCard from "./TripCard";

const pastTrips = [
  {
    id: 1,
    title: "Spiritual Rishikesh Retreat",
    location: "Rishikesh, India",
    date: "Dec 10 – Dec 17, 2025",
    travelers: 12,
    image: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=800&q=80",
    price: "₹11,500",
    description: "Completed yoga retreat with river rafting adventure",
    highlights: ["Yoga Sessions", "River Rafting", "Spiritual Tour"],
    status: "completed",
  },
  {
    id: 2,
    title: "Majestic Rajasthan Heritage",
    location: "Jaipur-Udaipur, India",
    date: "Nov 20 – Nov 28, 2025",
    travelers: 10,
    image: "https://images.unsplash.com/photo-1548013146-72479768bada?w=800&q=80",
    price: "₹16,800",
    description: "Explored royal palaces and desert landscapes",
    highlights: ["Fort Tours", "Desert Safari", "Cultural Shows"],
    status: "completed",
  },
  {
    id: 3,
    title: "Ladakh Adventure Expedition",
    location: "Leh-Ladakh, India",
    date: "Oct 15 – Oct 25, 2025",
    travelers: 8,
    image: "https://images.unsplash.com/photo-1596402184320-417e7178b2cd?w=800&q=80",
    price: "₹22,500",
    description: "High-altitude adventure with stunning mountain views",
    highlights: ["Bike Rides", "Monasteries", "Mountain Passes"],
    status: "completed",
  },
  {
    id: 4,
    title: "Andaman Island Paradise",
    location: "Andaman & Nicobar, India",
    date: "Sep 5 – Sep 12, 2025",
    travelers: 15,
    image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&q=80",
    price: "₹19,200",
    description: "Beach paradise with water sports and island hopping",
    highlights: ["Scuba Diving", "Island Tours", "Beach Activities"],
    status: "completed",
  },
  {
    id: 5,
    title: "Kashmir Valley Escapade",
    location: "Srinagar-Gulmarg, India",
    date: "Aug 18 – Aug 26, 2025",
    travelers: 11,
    image: "https://images.unsplash.com/photo-1586339277861-b0b895343ba5?w=800&q=80",
    price: "₹20,500",
    description: "Heaven on Earth with Dal Lake and snow-capped mountains",
    highlights: ["Shikara Ride", "Skiing", "Mughal Gardens"],
    status: "completed",
  },
  {
    id: 6,
    title: "Hampi Heritage Tour",
    location: "Hampi, Karnataka",
    date: "Jul 20 – Jul 25, 2025",
    travelers: 9,
    image: "https://images.unsplash.com/photo-1598948485421-33a1655d3c18?w=800&q=80",
    price: "₹12,800",
    description: "Ancient ruins and boulder landscapes",
    highlights: ["Temple Ruins", "Boulder Climbing", "Sunset Points"],
    status: "completed",
  },
  {
    id: 7,
    title: "Spiti Valley Expedition",
    location: "Spiti, Himachal Pradesh",
    date: "Jun 10 – Jun 20, 2025",
    travelers: 7,
    image: "https://images.unsplash.com/photo-1596854407944-bf87f6fdd49e?w=800&q=80",
    price: "₹25,500",
    description: "Remote monasteries and high-altitude desert",
    highlights: ["Monastery Tours", "High Passes", "Stargazing"],
    status: "completed",
  },
  {
    id: 8,
    title: "Ranthambore Wildlife Safari",
    location: "Ranthambore, Rajasthan",
    date: "May 15 – May 20, 2025",
    travelers: 12,
    image: "https://images.unsplash.com/photo-1624138784614-87fd1b6528f8?w=800&q=80",
    price: "₹18,500",
    description: "Tiger spotting and wildlife photography",
    highlights: ["Tiger Safari", "Wildlife Photography", "Fort Visit"],
    status: "completed",
  },
];

export default function PastTripsList() {
  return (
    <div className="space-y-6">
      {pastTrips.map((trip) => (
        <TripCard key={trip.id} {...trip} />
      ))}
    </div>
  );
}
