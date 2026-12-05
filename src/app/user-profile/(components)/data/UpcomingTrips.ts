export interface UpcomingTrip {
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
  groupMembers: {
    id: string;
    name: string;
    image: string;
    relation: string;
  }[];
  highlights: string[];
  rating: number;
  totalCost: number;
  description: string;
  visited: boolean;
  status: string; // "planning", "confirmed", "booked", "pending", etc.
  
}

export const upcomingTripsData = [
  {
    id: "trip_010",
    tourismName: "Goa Beach Festival 2026",
    location: "North Goa - Calangute & Baga",
    image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&auto=format&fit=crop&q=80&ixlib=rb-4.1.0",
    duration: {
      days: 5,
      startDate: "2026-02-20",
      endDate: "2026-02-25",
    },
    groupSize: 6,
    groupMembers: [
      { id: "gm26", name: "Ankit Verma", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&fit=crop&q=80", relation: "Friend" },
      { id: "gm27", name: "Swati Mishra", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&fit=crop&q=80", relation: "Friend" },
      { id: "gm28", name: "Ravi Kapoor", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&fit=crop&q=80", relation: "Colleague" },
      { id: "gm29", name: "Pooja Nair", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&fit=crop&q=80", relation: "Friend" },
      { id: "gm30", name: "Sameer Khan", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&fit=crop&q=80", relation: "Friend" },
      { id: "gm31", name: "Neetu Singh", image: "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=100&fit=crop&q=80", relation: "Colleague" }
    ],
    highlights: ["Sunset Beach Party at Baga", "Water Sports at Calangute", "Club Hopping Nightlife", "Fort Aguada Sunset", "Dudhsagar Falls Day Trip"],
    rating: 0,
    totalCost: 28500,
    description: "Ultimate beach party destination with water sports, nightlife, Portuguese forts, and cascading waterfalls during peak season",
    visited: false,
    status: "confirmed",
  },
  {
    id: "trip_011",
    tourismName: "Rishikesh Adventure Rush 2026",
    location: "Rishikesh, Uttarakhand",
    image: "https://images.unsplash.com/photo-1712510817140-917938f92e5b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8UmlzaGlrZXNofGVufDB8fDB8fHww",
    duration: {
      days: 4,
      startDate: "2026-03-15",
      endDate: "2026-03-19",
    },
    groupSize: 8,
    groupMembers: [
      { id: "gm32", name: "Deepak Joshi", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&fit=crop&q=80", relation: "Friend" },
      { id: "gm33", name: "Ritu Sharma", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&fit=crop&q=80", relation: "Friend" },
      { id: "gm34", name: "Vikrant Singh", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&fit=crop&q=80", relation: "Friend" },
      { id: "gm35", name: "Anjali Desai", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&fit=crop&q=80", relation: "Colleague" },
      { id: "gm36", name: "Arnav Mehta", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&fit=crop&q=80", relation: "Friend" },
      { id: "gm37", name: "Kavya Reddy", image: "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=100&fit=crop&q=80", relation: "Friend" },
      { id: "gm38", name: "Prateek Bose", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&fit=crop&q=80", relation: "Colleague" },
      { id: "gm39", name: "Shalini Gupta", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&fit=crop&q=80", relation: "Friend" }
    ],
    highlights: ["White Water River Rafting", "Bungee Jumping", "Ganga Aarti Ceremony", "Campfire Nights", "Neer Garh Waterfall Trek"],
    rating: 0,
    totalCost: 22000,
    description: "Yoga capital adventure package with Grade 3-4 rafting, world's highest bungee, spiritual Ganga Aarti, and waterfall treks",
    visited: false,
    status: "planning",
  },
  {
    id: "trip_012",
    tourismName: "Munnar Tea Estate Escape",
    location: "Munnar, Kerala",
    image: "https://images.unsplash.com/photo-1742106854508-3b9172e52545?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8bXVubmFyJTIwa2VyYWxhfGVufDB8fDB8fHww",
    duration: {
      days: 6,
      startDate: "2026-04-10",
      endDate: "2026-04-16",
    },
    groupSize: 4,
    groupMembers: [
      { id: "gm40", name: "Suman Rao", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&fit=crop&q=80", relation: "Family" },
      { id: "gm41", name: "Lakshmi Iyer", image: "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=100&fit=crop&q=80", relation: "Family" },
      { id: "gm42", name: "Arjun Menon", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&fit=crop&q=80", relation: "Family" },
      { id: "gm43", name: "Meera Nair", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&fit=crop&q=80", relation: "Family" }
    ],
    highlights: ["Tea Plantation Jeep Safari", "Eravikulam National Park", "Echo Point Boating", "Mattupetty Dam", "Top Station Viewpoint"],
    rating: 0,
    totalCost: 32000,
    description: "Kashmir of South India with rolling tea gardens, mist-covered hills, wildlife sanctuary, dams, and panoramic viewpoints",
    visited: false,
    status: "confirmed",
  },
  {
    id: "trip_013",
    tourismName: "Varanasi Spiritual Odyssey",
    location: "Varanasi & Sarnath, Uttar Pradesh",
    image: "https://images.unsplash.com/photo-1561359313-0639aad49ca6?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8dmFyYW5hc2klMjBnaGF0fGVufDB8fDB8fHww",
    duration: {
      days: 5,
      startDate: "2026-05-05",
      endDate: "2026-05-10",
    },
    groupSize: 5,
    groupMembers: [
      { id: "gm44", name: "Pandit Ji", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&fit=crop&q=80", relation: "Family Elder" },
      { id: "gm45", name: "Radha Devi", image: "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=100&fit=crop&q=80", relation: "Family" },
      { id: "gm46", name: "Vishnu Sharma", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&fit=crop&q=80", relation: "Family" },
      { id: "gm47", name: "Geeta Bai", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&fit=crop&q=80", relation: "Family" },
      { id: "gm48", name: "Krishna Kumar", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&fit=crop&q=80", relation: "Family" }
    ],
    highlights: ["Ganga Aarti at Dashashwamedh Ghat", "Kashi Vishwanath Temple Darshan", "Boat Ride at Sunrise", "Sarnath Buddhist Stupa", "Manikarnika Ghat"],
    rating: 0,
    totalCost: 18000,
    description: "World's oldest living city spiritual journey with eternal Ganga rituals, ancient temples, Buddhist heritage, and sacred ghats",
    visited: false,
    status: "booked",
  },
  {
    id: "trip_014",
    tourismName: "Spiti Valley Winter Expedition",
    location: "Spiti Valley, Himachal Pradesh",
    image: "https://images.unsplash.com/photo-1698753935121-153a106616d5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c3BpdGklMjB2YWxsZXl8ZW58MHx8MHx8fDA%3D",
    duration: {
      days: 9,
      startDate: "2026-01-25",
      endDate: "2026-02-03",
    },
    groupSize: 7,
    groupMembers: [
      { id: "gm49", name: "Tenzin Dorjee", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&fit=crop&q=80", relation: "Friend" },
      { id: "gm50", name: "Yangchen Lhamo", image: "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=100&fit=crop&q=80", relation: "Friend" },
      { id: "gm51", name: "Sonam Rinchen", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&fit=crop&q=80", relation: "Local Guide" },
      { id: "gm52", name: "Padma Dolma", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&fit=crop&q=80", relation: "Friend" },
      { id: "gm53", name: "Tashi Tsering", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&fit=crop&q=80", relation: "Friend" },
      { id: "gm54", name: "Dekyi Pemo", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&fit=crop&q=80", relation: "Colleague" },
      { id: "gm55", name: "Lobsang Gyatso", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&fit=crop&q=80", relation: "Friend" }
    ],
    highlights: ["Key Monastery Winter Visit", "Kaza Village Snowscape", "Chandra Tal Frozen Lake", "Dhankar Lake", "Hikkim World's Highest Post Office"],
    rating: 0,
    totalCost: 52000,
    description: "Cold desert winter wonderland with ancient monasteries, frozen lakes, snow villages, and high-altitude Himalayan adventures",
    visited: false,
    status: "planning",
  },
  {
    id: "trip_015",
    tourismName: "Andaman Island Paradise",
    location: "Port Blair & Havelock Island",
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&auto=format&fit=crop&q=80&ixlib=rb-4.1.0",
    duration: {
      days: 7,
      startDate: "2026-06-20",
      endDate: "2026-06-27",
    },
    groupSize: 3,
    groupMembers: [
      { id: "gm56", name: "Aryan Das", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&fit=crop&q=80", relation: "Brother" },
      { id: "gm57", name: "Riya Das", image: "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=100&fit=crop&q=80", relation: "Sister" },
      { id: "gm58", name: "Sourav Das", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&fit=crop&q=80", relation: "Cousin" }
    ],
    highlights: ["Radhanagar Beach Snorkeling", "Elephant Beach Scuba", "Cellular Jail Light & Sound", "Ross Island Ruins", "Baratang Mangrove Tunnel"],
    rating: 0,
    totalCost: 48000,
    description: "Emerald waters tropical paradise with world-famous beaches, coral reefs, historical prisons, and limestone caves adventure",
    visited: false,
    status: "confirmed",
  },
  {
    id: "trip_016",
    tourismName: "Jaipur Pink City Royal Tour",
    location: "Jaipur, Rajasthan",
    image: "https://images.unsplash.com/photo-1673807095836-36eabe26e1ff?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGphaXB1ciUyMHBpbmslMjBjaXR5fGVufDB8fDB8fHww",
    duration: {
      days: 4,
      startDate: "2026-07-12",
      endDate: "2026-07-16",
    },
    groupSize: 5,
    groupMembers: [
      { id: "gm59", name: "Rajput Vikram", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&fit=crop&q=80", relation: "Friend" },
      { id: "gm60", name: "Rani Padmavati", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&fit=crop&q=80", relation: "Friend" },
      { id: "gm61", name: "Maharaja Singh", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&fit=crop&q=80", relation: "Colleague" },
      { id: "gm62", name: "Princess Meera", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&fit=crop&q=80", relation: "Friend" },
      { id: "gm63", name: "Raja Pratap", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&fit=crop&q=80", relation: "Friend" }
    ],
    highlights: ["Amber Fort Elephant Ride", "City Palace Museum", "Hawa Mahal Photo Stop", "Jantar Mantar Observatory", "Chokhi Dhani Village"],
    rating: 0,
    totalCost: 24000,
    description: "Royal Rajasthan capital with majestic forts, palaces, astronomical marvels, colorful markets, and ethnic village experience",
    visited: false,
    status: "pending",
  },
  {
    id: "trip_017",
    tourismName: "Darjeeling Himalayan Sunrise",
    location: "Darjeeling, West Bengal",
    image: "https://images.unsplash.com/photo-1724159609417-0b84ff619e7c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8ZGFyamVlbGluZ3xlbnwwfHwwfHx8MA%3D%3D",
    duration: {
      days: 5,
      startDate: "2026-08-18",
      endDate: "2026-08-23",
    },
    groupSize: 6,
    groupMembers: [
      { id: "gm64", name: "Tenzing Sherpa", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&fit=crop&q=80", relation: "Local Friend" },
      { id: "gm65", name: "Mingma Lama", image: "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=100&fit=crop&q=80", relation: "Friend" },
      { id: "gm66", name: "Pasang Nurbu", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&fit=crop&q=80", relation: "Colleague" },
      { id: "gm67", name: "Doma Yangchen", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&fit=crop&q=80", relation: "Friend" },
      { id: "gm68", name: "Kunsang Dorjee", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&fit=crop&q=80", relation: "Friend" },
      { id: "gm69", name: "Pem Dolkar", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&fit=crop&q=80", relation: "Family" }
    ],
    highlights: ["Tiger Hill Kanchenjunga Sunrise", "Toy Train Joyride", "Batasia Loop War Memorial", "Himalayan Mountaineering Institute", "Tea Garden Visit"],
    rating: 0,
    totalCost: 29000,
    description: "Queen of Hills with breathtaking sunrise views, UNESCO heritage toy train, tea plantations, and mountaineering museum",
    visited: false,
    status: "confirmed",
  }
];
