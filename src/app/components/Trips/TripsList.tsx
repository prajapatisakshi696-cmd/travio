import TripCard from "./TripCard";

const trips = [
  {
    id: 1,
    title: "Beach Paradise Goa",
    location: "Goa, India",
    date: "Jan 3 – Jan 10, 2026",
    travelers: 9,
    image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800&q=80",
    price: "₹12,500",
    description: "Explore stunning beaches, water sports & nightlife",
    highlights: ["Beach Activities", "Water Sports", "Party Scene"],
  },
  {
    id: 2,
    title: "Backwaters & Hills Kerala",
    location: "Kerala, India",
    date: "Jan 15 – Jan 21, 2026",
    travelers: 7,
    image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800&q=80",
    price: "₹15,800",
    description: "Experience serene backwaters & tea plantations",
    highlights: ["Houseboat Stay", "Tea Gardens", "Ayurveda"],
  },
   {
    id: 3,
    title: "Snow Adventure Manali",
    location: "Manali, India",
    date: "Feb 5 – Feb 12, 2026",
    travelers: 8,
    image: "https://images.unsplash.com/photo-1605649487212-47bdab064df7?w=800&q=80",
    price: "₹18,200",
    description: "Thrilling snow activities in the Himalayas",
    highlights: ["Snow Activities", "Trekking", "Mountain Views"],
  },
  {
    id: 4,
    title: "Desert Safari Rajasthan",
    location: "Jaisalmer, India",
    date: "Feb 15 – Feb 22, 2026",
    travelers: 10,
    image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?w=800&q=80",
    price: "₹14,500",
    description: "Royal forts, camel safari & desert camping",
    highlights: ["Camel Safari", "Fort Tours", "Desert Camping"],
  },
  {
    id: 5,
    title: "Spiritual Varanasi Journey",
    location: "Varanasi, India",
    date: "Feb 28 – Mar 5, 2026",
    travelers: 6,
    image: "https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=800&q=80",
    price: "₹9,800",
    description: "Ancient temples, Ganga Aarti & spiritual experience",
    highlights: ["Ganga Aarti", "Temple Tours", "Boat Rides"],
  },
  {
    id: 6,
    title: "Himachal Hill Stations",
    location: "Shimla-Dharamshala, India",
    date: "Mar 10 – Mar 17, 2026",
    travelers: 9,
    image: "https://images.unsplash.com/photo-1571115177098-24ec42ed204d?w=800&q=80",
    price: "₹16,500",
    description: "Colonial architecture and Tibetan monasteries",
    highlights: ["Mall Road", "Monastery Tours", "Mountain Trails"],
  },
  {
    id: 7,
    title: "Uttarakhand Pilgrimage",
    location: "Haridwar-Kedarnath, India",
    date: "Apr 5 – Apr 12, 2026",
    travelers: 14,
    image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800&q=80",
    price: "₹17,800",
    description: "Sacred temples in the Himalayan foothills",
    highlights: ["Temple Visits", "Ganga Aarti", "Trekking"],
  },
];

export default function TripsList() {
  return (
    <div className="space-y-6">
      {trips.map((trip) => (
        <TripCard key={trip.id} {...trip} />
      ))}
    </div>
  );
}
