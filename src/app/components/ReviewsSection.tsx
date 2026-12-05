import ReviewCard from "./ReviewCard";

const reviews = [
  {
    id: 1,
    name: "Ajay",
    date: "12/06/2025",
    rating: 4.5,
    review:
      "I recently met [Name] through [App Name], and it turned out to be a great experience. She was friendly, respectful, and easy to talk from the start. We explored the area together, shared some good laughs, and had meaningful conversations that made the time fly. She was punctual, genuine, and made me feel comfortable throughout the meet-up. I’d definitely recommend connecting with her if you get the chance – she’s someone who values positive interactions and makes the experience enjoyable.",
  },
  {
    id: 2,
    name: "Shivam",
    date: "12/06/2025",
    rating: 5,
    review:
      "I recently met [Name] through [App Name], and it turned out to be a great experience. She was friendly, respectful, and easy to talk from the start. We explored the area together, shared some good laughs, and had meaningful conversations that made the time fly.",
  },
  {
    id: 3,
    name: "Himanshu yadav",
    date: "12/06/2025",
    rating: 5,
    review:
      "Trip was really amazing and having an Amzing experiance with New people Enjoyed alot.",
  },
];

export default function ReviewsSection() {
  return (
    <section>
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">Travelers Reviews</h3>

          <div className="mt-1 flex items-center gap-2 text-sm">
            <div className="flex text-yellow-400">★★★★☆</div>
            <span className="text-gray-600">4/5 based on 83 reviews</span>
          </div>
        </div>

        <button className="text-sm font-medium text-rose-500 hover:underline">
          Show All Reviews
        </button>
      </div>

      {/* Review Grid */}
      <div className="grid gap-6 md:grid-cols-2">
        {reviews.map((review) => (
          <ReviewCard key={review.id} {...review} />
        ))}
      </div>
    </section>
  );
}
