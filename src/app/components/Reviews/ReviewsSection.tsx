"use client"
import ReviewCard from "./ReviewCard";

const reviews = [
  {
    id: 1,
    name: "Ajay Kumar",
    date: "2025-12-15",
    rating: 5,
    review:
      "Had an incredible journey to Goa! The trip was perfectly organized with amazing activities. Met wonderful people and created memories that will last a lifetime. Highly recommend this travel companion!",
    avatarUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&q=80",
  },
  {
    id: 2,
    name: "Shivam Patel",
    date: "2025-11-28",
    rating: 5,
    review:
      "Best travel experience ever! The Kerala backwaters trip was magical. Our travel buddy was friendly, knowledgeable, and made sure everyone felt included. The houseboat stay was the highlight!",
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80",
  },
  {
    id: 3,
    name: "Priya Sharma",
    date: "2025-11-10",
    rating: 4.5,
    review:
      "Amazing Manali trip! The snow activities were thrilling and the mountain views breathtaking. Great organization and even better company. Would definitely travel together again!",
    avatarUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&q=80",
  },
  {
    id: 4,
    name: "Rahul Singh",
    date: "2025-10-22",
    rating: 5,
    review:
      "Fantastic Rajasthan trip! Explored beautiful forts and palaces. The cultural experiences were authentic and the local cuisine was delicious. Perfect blend of adventure and culture!",
    avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80",
  },
  {
    id: 5,
    name: "Neha Gupta",
    date: "2025-10-05",
    rating: 4.5,
    review:
      "Loved the Rishikesh adventure! River rafting was exhilarating and the yoga sessions by the Ganges were so peaceful. Great mix of thrill and relaxation. Highly recommended!",
    avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&q=80",
  },
  {
    id: 6,
    name: "Vikram Reddy",
    date: "2025-09-18",
    rating: 5,
    review:
      "Incredible Ladakh expedition! The landscapes were surreal and the journey unforgettable. Our travel companion was experienced and made the high-altitude trek safe and enjoyable!",
    avatarUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&q=80",
  },
  {
    id: 7,
    name: "Ananya Iyer",
    date: "2025-08-25",
    rating: 5,
    review:
      "Wonderful Kashmir trip! The Dal Lake shikara ride was romantic and the Mughal gardens were stunning. Perfect hospitality and great travel buddy who knew all the best spots!",
    avatarUrl: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80",
  },
  {
    id: 8,
    name: "Arjun Malhotra",
    date: "2025-08-10",
    rating: 4.5,
    review:
      "Awesome Andaman trip! Scuba diving at Havelock Island was a dream come true. Crystal clear waters and vibrant marine life. Our guide made it safe and fun for first-timers!",
    avatarUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80",
  },
  {
    id: 9,
    name: "Kavya Menon",
    date: "2025-07-28",
    rating: 5,
    review:
      "Spiritual Varanasi journey was life-changing! The Ganga Aarti was mesmerizing and the temple tours were enlightening. My travel companion respected all traditions and shared deep insights!",
    avatarUrl: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=100&q=80",
  },
  {
    id: 10,
    name: "Rohit Kapoor",
    date: "2025-07-15",
    rating: 4.5,
    review:
      "Amazing Hampi exploration! The ancient ruins and boulder landscapes were fascinating. Great photography opportunities and our travel buddy was very knowledgeable about history!",
    avatarUrl: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=100&q=80",
  },
  {
    id: 11,
    name: "Meera Nair",
    date: "2025-06-30",
    rating: 5,
    review:
      "Perfect Udaipur getaway! The City Palace and Lake Pichola were breathtaking. Romantic ambiance everywhere and our travel companion made excellent recommendations for local cuisine!",
    avatarUrl: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=100&q=80",
  },
  {
    id: 12,
    name: "Karan Desai",
    date: "2025-06-18",
    rating: 5,
    review:
      "Epic Spiti Valley adventure! Remote monasteries, high-altitude villages, and stunning vistas. Challenging but rewarding journey with an experienced and supportive travel buddy!",
    avatarUrl: "https://images.unsplash.com/photo-1503443207922-dff7d543fd0e?w=100&q=80",
  },
];

export default function ReviewsSection() {
  const averageRating =
    reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;

  return (
    <section>
      {/* Review Grid */}
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {reviews.map((review) => (
          <ReviewCard key={review.id} {...review} />
        ))}
      </div>
    </section>
  );
}
