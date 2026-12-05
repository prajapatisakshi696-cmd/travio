"use client";

import { reviewsData } from "@/app/user-profile/(components)/data/Reviews";
import { useState } from "react";

export default function Reviews() {
  const [showAll, setShowAll] = useState(false);

  const visibleReviews = showAll
    ? reviewsData
    : reviewsData.slice(0, 2);

  return (
    <section className="w-[98%] mx-auto my-10 border border-gray-300 rounded-xl p-6 bg-white">
      {/* HEADER */}
      <div className="mb-8">
        <h2 className="text-2xl font-semibold text-gray-900">
          Reviews from Trip Mates
        </h2>

        <div className="flex items-center gap-2 mt-2 text-sm text-gray-600">
          <span className="text-yellow-400 text-lg">★★★★★</span>
          <span className="font-medium">4.9</span>
          <span>Based on {reviewsData.length} reviews</span>
        </div>
      </div>

      {/* REVIEWS LIST */}
      <div className="space-y-8">
        {visibleReviews.map((review) => (
          <div
            key={review.id}
            className="border-b border-gray-200 pb-8 last:border-none"
          >
            {/* TOP ROW */}
            <div className="flex justify-between items-start">
              <div className="flex gap-4">
                {/* Avatar */}
                <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center text-gray-700 font-semibold">
                  {review.name.charAt(0)}
                </div>

                {/* Name + Trip */}
                <div>
                  <p className="font-semibold text-gray-900">
                    {review.name}
                  </p>
                  <p className="text-sm text-gray-500">
                    {review.tripName}
                  </p>
                </div>
              </div>

              {/* Rating */}
              <div className="text-yellow-400 text-lg">
                {"★".repeat(review.rating)}
              </div>
            </div>

            {/* REVIEW TEXT */}
            <p className="text-gray-700 text-sm leading-relaxed mt-4 max-w-4xl">
              {review.text}
            </p>

            {/* TAGS */}
            <div className="flex flex-wrap gap-2 mt-4">
              {review.tags?.map((tag: string) => (
                <span
                  key={tag}
                  className="px-3 py-1 text-xs font-medium rounded-full bg-[#173F4B] text-white border border-[#12323E]"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* DATE */}
            <p className="text-sm text-gray-500 mt-3">
              {review.date}
            </p>
          </div>
        ))}
      </div>

      {/* LOAD MORE */}
      {!showAll && reviewsData.length > 2 && (
        <div className="flex justify-center mt-10">
          <button
            onClick={() => setShowAll(true)}
            className="px-6 py-2 border border-[#173F4B] text-black rounded-md text-sm font-medium hover:bg-slate-400 transition"
          >
            Load More Reviews
          </button>
        </div>
      )}
    </section>
  );
}
