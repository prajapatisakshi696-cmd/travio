"use client";

import Image from "next/image";
import { useRef } from "react";

const agencies = [
  {
    id: 1,
    name: "Unseened Travels",
    location: "Delhi, India",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1498307833015-e7b400441eb8?w=400&q=80",
  },
  {
    id: 2,
    name: "Himalayan Quest Tours",
    location: "Manali, India",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?w=400&q=80",
  },
  {
    id: 3,
    name: "Coastal Breeze Holidays",
    location: "Goa, India",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1506869640319-fe1a24fd76dc?w=500&q=80",
  },
  {
    id: 4,
    name: "Backwater Escape Travels",
    location: "Alleppey, India",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?w=400&q=80",
  },
  {
    id: 5,
    name: "Desert Mirage Journeys",
    location: "Jaisalmer, India",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1512758017271-d7b84c2113f1?w=400&q=80",
  },
];

export default function SimilarAgencies() {
  const sliderRef = useRef<HTMLDivElement>(null);

  const scrollLeft = () => {
    sliderRef.current?.scrollBy({ left: -360, behavior: "smooth" });
  };

  const scrollRight = () => {
    sliderRef.current?.scrollBy({ left: 360, behavior: "smooth" });
  };

  return (
    <div className="relative w-full">
      {/* LEFT BUTTON */}
      <button
        onClick={scrollLeft}
        className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white border shadow p-2"
      >
        ‹
      </button>

      {/* RIGHT BUTTON */}
      <button
        onClick={scrollRight}
        className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white border shadow p-2"
      >
        ›
      </button>

      {/* SLIDER */}
      <div
        ref={sliderRef}
        className="flex gap-8 overflow-x-scroll scroll-smooth px-12 no-scrollbar"
      >
        {agencies.map((agency) => (
          <div
            key={agency.id}
            className="min-w-85 bg-white shadow-sm"
          >
            <div className="relative h-57 w-full">
              <Image
                src={agency.image}
                alt={agency.name}
                fill
                className="object-cover"
              />
            </div>

            <div className="p-5 space-y-2">
              <h4 className="font-semibold">{agency.name}</h4>

              <div className="flex justify-between text-sm text-slate-600">
                <span>{agency.location}</span>
                <span>⭐ {agency.rating}</span>
              </div>

              <p className="text-xs text-slate-400 uppercase">
                Verified Travel Partner
              </p>

              <button className="w-full mt-2 border py-2 text-sm font-medium text-[#f6f6f7] hover:bg-[#f2f4f5] hover:text-[#173F4B] transition-colors bg-[#173F4B]">
                View Agency Profile
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}