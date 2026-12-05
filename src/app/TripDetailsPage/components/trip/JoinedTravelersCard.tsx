"use client";

import { useState } from "react";





export default function JoinedTravelersCard({
  travelers,
}: JoinedTravelersCardProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggleTraveler = (index: number) => {
    setActiveIndex((prev) => (prev === index ? null : index));
  };

  return (
    <div className="shadow-sm bg-white px-4 py-3 border space-y-4">
      <h3 className="text-sm font-medium text-gray-900">
        Joined Travelers
      </h3>

      <div className="space-y-3">
        {travelers.map((traveler, index) => {
          const initials = traveler.name
            .split(" ")
            .map((w) => w[0])
            .join("");

          const isOpen = activeIndex === index;

          return (
            <div
              key={index}
              className="border px-3 py-2 space-y-2"
            >
              {/* Header row */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center text-xs font-medium text-gray-600">
                    {initials}
                  </div>

                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      {traveler.name}
                    </p>
                    <p className="text-xs text-gray-500">
                      ★ {traveler.rating}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => toggleTraveler(index)}
                  className="
                    text-xs
                    font-medium
                    text-[#173F4B]
                    border
                    border-[#173F4B]
                    px-3
                    py-1.5
                    hover:bg-gray-300
                    transition
                  "
                >
                  {isOpen ? "Hide" : "View"}
                </button>
              </div>

              {/* Expanded content */}
              {isOpen && (
                <div className="text-sm text-gray-600">
                  <p>
                    This traveler has joined the trip and is looking
                    forward to the experience.
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
