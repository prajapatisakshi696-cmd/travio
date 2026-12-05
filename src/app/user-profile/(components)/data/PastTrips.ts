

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
  status: string;
}

export const pastTripsData = [
  {
    id: "trip_005",
    tourismName: "Kashmir Valley Retreat 2025",
    location: "Srinagar & Gulmarg, Jammu & Kashmir",
    image: "https://images.unsplash.com/photo-1672215251935-0edbeec181ce?q=80&w=999&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    duration: {
      days: 8,
      startDate: "2025-05-10",
      endDate: "2025-05-18",
    },
    groupSize: 5,
    groupMembers: [
      { id: "gm1", name: "Rahul Sharma", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&fit=crop&q=80", relation: "Friend" },
      { id: "gm2", name: "Priya Singh", image: "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8d29tYW58ZW58MHx8MHx8fDA%3D", relation: "Colleague" },
      { id: "gm3", name: "Amit Patel", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&fit=crop&q=80", relation: "Friend" },
      { id: "gm4", name: "Neha Gupta", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&fit=crop&q=80", relation: "Family" },
      { id: "gm5", name: "Vikram Rao", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&fit=crop&q=80", relation: "Friend" }
    ],
    highlights: ["Dal Lake Houseboat", "Gulmarg Gondola Ride", "Pahalgam Betaab Valley", "Nishat & Shalimar Gardens"],
    rating: 4.9,
    totalCost: 35000,
    description: "Luxurious houseboat stays on Dal Lake, world's highest gondola at Gulmarg, lush meadows, and Mughal gardens in the paradise valley",
    visited: true,
    status: "Completed",
  },
  {
    id: "trip_006",
    tourismName: "Ladakh High-Altitude Expedition",
    location: "Leh-Ladakh",
    image: "https://images.unsplash.com/photo-1617824077360-7a77db40aae1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8bGFkYWtofGVufDB8fDB8fHww",
    duration: {
      days: 10,
      startDate: "2025-06-15",
      endDate: "2025-06-25",
    },
    groupSize: 7,
    groupMembers: [
      { id: "gm6", name: "Suresh Kumar", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&fit=crop&q=80", relation: "Family" },
      { id: "gm7", name: "Anita Devi", image: "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8d29tYW58ZW58MHx8MHx8fDA%3D", relation: "Family" },
      { id: "gm8", name: "Rohan Mehta", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&fit=crop&q=80", relation: "Friend" },
      { id: "gm9", name: "Kavita Joshi", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&fit=crop&q=80", relation: "Colleague" },
      { id: "gm10", name: "Deepak Yadav", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&fit=crop&q=80", relation: "Friend" },
      { id: "gm11", name: "Meera Nair", image: "https://images.unsplash.com/photo-1588586392479-0d23f290397b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c3lkbmV5JTIwc3dlZW5leXxlbnwwfHwwfHx8MA%3D%3D", relation: "Friend" },
      { id: "gm12", name: "Arjun Reddy", image: "https://images.unsplash.com/photo-1588586392479-0d23f290397b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c3lkbmV5JTIwc3dlZW5leXxlbnwwfHwwfHx8MA%3D%3D", relation: "Colleague" }
    ],
    highlights: ["Pangong Tso Lake", "Nubra Valley Camels", "World's Highest Motorable Pass Khardung La", "Magnetic Hill", "Thiksey Monastery"],
    rating: 4.7,
    totalCost: 45000,
    description: "Epic road trip crossing high passes to color-changing Pangong Lake, sand dunes of Nubra, ancient monasteries amid barren mountains",
    visited: true,
    status: "Completed",
  },
  {
    id: "trip_007",
    tourismName: "Udaipur Royal Lakeside Escape",
    location: "Udaipur, Rajasthan",
    image: "https://images.unsplash.com/photo-1566192873631-510a615fa5f3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHVkYWlwdXIlMjBsYWtlfGVufDB8fDB8fHww",
    duration: {
      days: 5,
      startDate: "2025-04-01",
      endDate: "2025-04-06",
    },
    groupSize: 4,
    groupMembers: [
      { id: "gm13", name: "Lakshmi Menon", image: "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8d29tYW58ZW58MHx8MHx8fDA%3D", relation: "Family" },
      { id: "gm14", name: "Rajesh Iyer", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&fit=crop&q=80", relation: "Family" },
      { id: "gm15", name: "Sneha Bose", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&fit=crop&q=80", relation: "Friend" },
      { id: "gm16", name: "Karan Malhotra", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&fit=crop&q=80", relation: "Friend" }
    ],
    highlights: ["Lake Pichola Sunset Boat Ride", "City Palace Museum", "Saheliyon-ki-Bari Gardens", "Bagore-ki-Haveli Folk Dance"],
    rating: 4.8,
    totalCost: 21000,
    description: "Venice of the East with boat rides on Lake Pichola, opulent palaces, marble gardens, and evening cultural performances",
    visited: true,
    status: "Completed",
  },
  {
    id: "trip_008",
    tourismName: "Meghalaya Misty Hills Adventure",
    location: "Shillong & Cherrapunji, Meghalaya",
    image: "https://images.unsplash.com/photo-1574840250209-0112766aadbe?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fG1lZ2hhbGF5YXxlbnwwfHwwfHx8MA%3D%3D",
    duration: {
      days: 6,
      startDate: "2025-03-20",
      endDate: "2025-03-26",
    },
    groupSize: 6,
    groupMembers: [
      { id: "gm17", name: "Pooja Das", image: "https://images.unsplash.com/photo-1588586392479-0d23f290397b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c3lkbmV5JTIwc3dlZW5leXxlbnwwfHwwfHx8MA%3D%3D", relation: "Colleague" },
      { id: "gm18", name: "Manish Roy", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&fit=crop&q=80", relation: "Friend" },
      { id: "gm19", name: "Riya Sen", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8d29ya2luZyUyMHByb2Zlc3Npb25hbHxlbnwwfHwwfHx8MA%3D%3D", relation: "Friend" },
      { id: "gm20", name: "Tarun Paul", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&fit=crop&q=80", relation: "Colleague" },
      { id: "gm21", name: "Simran Kaur", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&fit=crop&q=80", relation: "Family" },
      { id: "gm22", name: "Vishal Thakur", image: "https://images.unsplash.com/photo-1588586392479-0d23f290397b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c3lkbmV5JTIwc3dlZW5leXxlbnwwfHwwfHx8MA%3D%3D", relation: "Friend" }
    ],
    highlights: ["Umiam Lake Boating", "Living Root Bridges", "Elephant Falls", "Shillong Peak Viewpoint", "Mawsmai Cave"],
    rating: 4.6,
    totalCost: 28000,
    description: "Scotland of the East featuring pine-covered hills, crystal lakes, living bridges, thundering waterfalls, and hidden caves",
    visited: true,
    status: "Completed",
  },
  {
    id: "trip_009",
    tourismName: "Pondicherry Colonial Beach Retreat",
    location: "Pondicherry (Puducherry)",
    image: "https://images.unsplash.com/photo-1623007367443-41e6d49028f5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fHBvbmRpY2hlcnJ5JTIwYmVhY2h8ZW58MHx8MHx8fDA%3D",
    duration: {
      days: 4,
      startDate: "2025-02-14",
      endDate: "2025-02-18",
    },
    groupSize: 3,
    groupMembers: [
      { id: "gm23", name: "Aishwarya Pillai", image: "https://images.unsplash.com/photo-1665436035665-d7dad9086ee2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8d29ya2luZyUyMHByb2Zlc3Npb25hbHxlbnwwfHwwfHx8MA%3D%3D", relation: "Friend" },
      { id: "gm24", name: "Nikhil Chabra", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&fit=crop&q=80", relation: "Friend" },
      { id: "gm25", name: "Divya Rani", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8d29ya2luZyUyMHByb2Zlc3Npb25hbHxlbnwwfHwwfHx8MA%3D%3D", relation: "Colleague" }
    ],
    highlights: ["White Town French Architecture", "Promenade Beach Sunrise", "Auroville Matrimandir", "Paradise Beach", "Sri Aurobindo Ashram"],
    rating: 4.7,
    totalCost: 15000,
    description: "French colonial streets, serene beaches, spiritual Auroville dome, cafes, and ashram tranquility by the Bay of Bengal",
    visited: true,
    status: "Completed",
  },
];
