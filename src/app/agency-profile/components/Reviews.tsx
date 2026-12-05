"use client";

import { useState } from "react";

interface Review {
  id: number;
  name: string;
  date: string;
  rating: number;
  text: string;
  verified: boolean;
}

const reviewsData: Review[] = [
  {
    id: 1,
    name: "Tanush Yadav",
    date: "12 Jun 2025",
    rating: 5,
    verified: true,
    text:
      "I recently met the team through the platform and it turned out to be a great experience. Everything was well planned, smooth, and enjoyable. Highly recommended.",
  },
  {
    id: 2,
    name: "Ankit Sharma",
    date: "12 Jun 2025",
    rating: 5,
    verified: true,
    text:
      "The trip was thoughtfully curated and stress-free. The team was professional and ensured we were comfortable throughout the journey.",
  },
  {
    id: 3,
    name: "Rishabh",
    date: "05 Jun 2025",
    rating: 4,
    verified: true,
    text:
      "Well-organized trip with smooth coordination. Some days felt a bit rushed, but overall it was a good experience.",
  },
  {
    id: 4,
    name: "Chhavi",
    date: "01 Jun 2025",
    rating: 5,
    verified: true,
    text:
      "Amazing experience overall. Communication was clear, planning was solid, and support was responsive at every step.",
  },
];

export default function Reviews() {
  const [reviews] = useState(reviewsData);

  return (
    <section className="mt-12">
      {/* HEADER */}
      <div className="flex items-end justify-between mb-10">
        <div>
          <h2 className="text-2xl font-semibold text-slate-900">
            Travelers Reviews
          </h2>

          <div className="flex items-center gap-3 mt-2 text-sm text-slate-600">
            <div className="flex text-yellow-400 text-base">
              ★★★★★
            </div>
            <span className="text-slate-500">
              4.8 based on 83 reviews
            </span>
          </div>
        </div>

        <button className="text-sm font-medium text-[#173F4B] hover:underline">
          Show all reviews
        </button>
      </div>

      {/* REVIEWS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {reviews.map((review) => (
          <div
            key={review.id}
            className="bg-white border border-slate-200 p-6 shadow-sm hover:shadow-md transition"
          >
            {/* USER HEADER */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-4">
                <div className="w-11 h-11  bg-slate-100 flex items-center justify-center text-slate-700 font-semibold">
                  {review.name.charAt(0)}
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    <p className="font-medium text-slate-900">
                      {review.name}
                    </p>
                    {review.verified && (
                      <span className="text-xs px-2 py-0.5  bg-slate-100 text-slate-600">
                        Verified
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {review.date}
                  </p>
                </div>
              </div>

              <span className="text-slate-400 text-lg">⋯</span>
            </div>

            {/* RATING */}
            <div className="flex items-center gap-1 text-yellow-400 mb-4">
              {"★".repeat(review.rating)}
              <span className="text-xs text-slate-500 ml-2">
                {review.rating}.0
              </span>
            </div>

            {/* REVIEW TEXT */}
            <p className="text-sm text-slate-700 leading-relaxed">
              {review.text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
