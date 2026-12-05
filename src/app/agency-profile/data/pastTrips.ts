

// Past Trips

export interface PastTrip {
  id: string;
  tourismName: string;
  location: string;
  image: string;
  duration: {
    days: number;
    startDate: string;
    endDate: string;
  };
  groupSize: number;
  highlights: string[];
  rating: number;
  totalCost: number;
  description: string;
  visited: boolean;
}

export const pastTripsData: PastTrip[] = [
  {
    id: "trip_001",
    tourismName: "Himalayan Adventure 2024",
    location: "Manali, Himachal Pradesh",
    image: "/Manali.jpg",
    duration: {
      days: 7,
      startDate: "2024-09-15",
      endDate: "2024-09-22",
    },
    groupSize: 6,
    highlights: ["Rohtang Pass", "Hadimba Temple", "Mall Road"],
    rating: 4.8,
    totalCost: 28500,
    description: "Scenic mountain trek with breathtaking views and cultural experiences",
    visited: true,
  },
  {
    id: "trip_002",
    tourismName: "Goa Beach Escape",
    location: "Goa",
    image: "/Goa.jpg",
    duration: {
      days: 5,
      startDate: "2024-08-01",
      endDate: "2024-08-06",
    },
    groupSize: 4,
    highlights: ["Baga Beach", "Fort Aguada", "Spice Plantation"],
    rating: 4.5,
    totalCost: 18000,
    description: "Tropical paradise with golden beaches and vibrant nightlife",
    visited: true,
  },
  {
    id: "trip_003",
    tourismName: "Kerala Backwaters",
    location: "Kochi & Alleppey, Kerala",
    image: "/Kochi.jpg",
    duration: {
      days: 6,
      startDate: "2024-07-10",
      endDate: "2024-07-16",
    },
    groupSize: 5,
    highlights: ["Houseboat Cruise", "Chinese Fishing Nets", "Spice Markets"],
    rating: 4.9,
    totalCost: 22000,
    description: "Serene backwaters journey with traditional Kerala cuisine",
    visited: true,
  },
  {
    id: "trip_004",
    tourismName: "Rajasthan Heritage Tour",
    location: "Jaipur, Rajasthan",
    image: "/Jaipur.jpg",
    duration: {
      days: 4,
      startDate: "2024-06-20",
      endDate: "2024-06-24",
    },
    groupSize: 8,
    highlights: ["City Palace", "Hawa Mahal", "Jantar Mantar"],
    rating: 4.6,
    totalCost: 16000,
    description: "Cultural immersion in the Pink City with historical monuments",
    visited: true,
  },
];


