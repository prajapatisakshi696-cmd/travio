export interface Review {
  id: number;
  name: string;
  tripName: string;
  rating: number;
  text: string;
  date: string;
  tags?: string[];
}

export const reviewsData: Review[] = [
  {
    id: 1,
    name: "John Davis",
    tripName: "Seoul Food & Culture Trip",
    rating: 5,
    text:
      "Sydney was an amazing travel companion! She’s adventurous, respectful, and always excited to try new experiences. Her photography skills meant we got incredible shots throughout the trip.",
    date: "August 2024",
    tags: ["Adventurous", "Respectful", "Fun"],
  },
  {
    id: 2,
    name: "Jenny Wilson",
    tripName: "Seoul Food & Culture Trip",
    rating: 5,
    text:
      "Traveling with Sydney was a joy. She’s well-organized, friendly, and always made sure everyone felt included. I would absolutely travel with her again.",
    date: "August 2024",
    tags: ["Friendly", "Organized", "Supportive"],
  },
  {
    id: 3,
    name: "Michael Brown",
    tripName: "Paris City Explorer",
    rating: 4,
    text:
      "Great travel partner with a deep appreciation for culture and local experiences. Sydney helped plan our days efficiently while still keeping things relaxed.",
    date: "June 2024",
    tags: ["Cultural", "Planned", "Relaxed"],
  },
  {
    id: 4,
    name: "Sophia Martinez",
    tripName: "Bali Adventure Retreat",
    rating: 5,
    text:
      "Sydney’s energy is contagious! From sunrise hikes to beach sunsets, she made every moment special. Highly recommended for adventure trips.",
    date: "April 2024",
    tags: ["Energetic", "Adventurous", "Positive"],
  },
  {
    id: 5,
    name: "Daniel Lee",
    tripName: "Tokyo Photography Walk",
    rating: 4,
    text:
      "As a photography enthusiast, Sydney brought a creative eye to the trip. She knows the best spots and timing for great photos.",
    date: "February 2024",
    tags: ["Creative", "Photographer", "Patient"],
  },
];