"use client";

import Image from "next/image";

const upcomingTrips = [
  {
    id: 1,
    title: "Bali Escape",
    location: "Bali, Indonesia",
    date: "15 Jan 2025",
    duration: "7 Days / 6 Nights",
    price: "₹75,000",
    badge: "3 spots left",
    image:
      "https://images.unsplash.com/photo-1553902000-e036b7d05af5",
  },
  {
    id: 2,
    title: "Kerala Backwaters",
    location: "Kerala, India",
    date: "20 Jan 2025",
    duration: "5 Days / 4 Nights",
    price: "₹32,000",
    badge: "Few seats",
    image:
      "https://images.unsplash.com/photo-1506461883276-594a12b11cf3",
  },
  {
    id: 3,
    title: "Swiss Adventure",
    location: "Interlaken, Switzerland",
    date: "02 Feb 2025",
    duration: "10 Days / 9 Nights",
    price: "₹1,45,000",
    badge: "Trending",
    image:
      "https://images.unsplash.com/photo-1586752488885-6ce47fdfd874",
  },
  
  {
    id: 4,
    title: "Dubai Luxury Tour",
    location: "Dubai, UAE",
    date: "05 Feb 2025",
    duration: "6 Days / 5 Nights",
    price: "₹89,000",
    badge: "New",
    image:
      "https://images.unsplash.com/photo-1512582505695-16a1c0d7ff6a",
  },
  {
    id: 5,
    title: "Himachal Trek",
    location: "Manali, India",
    date: "28 Jan 2025",
    duration: "8 Days / 7 Nights",
    price: "₹28,000",
    badge: "Popular",
    image:
      "https://images.unsplash.com/photo-1574007768454-75b5d20f6454",
  },
  {
    id: 6,
    title: "Rome Highlights",
    location: "France, Italy",
    date: "10 Mar 2025",
    duration: "12 Days / 11 Nights",
    price: "₹1,95,000",
    badge: "Limited",
    image:
      "https://images.unsplash.com/photo-1599825841064-0089d640aa43",
  },
];

export default function UpcomingTrips() {
  return (
    <section className="mt-12">
      {/* SECTION HEADER */}
      <div className="text-center mb-6">
        <h2 className="text-3xl font-semibold tracking-tight text-slate-900">
          Upcoming Trips
        </h2>
        <p className="mt-2 text-sm text-slate-500 max-w-md mx-auto">
          Carefully curated journeys you can join soon
        </p>
      </div>

      {/* SUBTLE DIVIDER */}
      <div className="flex justify-center mb-10">
        <span className="h-0.5 w-16 bg-[#173F4B]/40"></span>
      </div>

      {/* TRIPS GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {upcomingTrips.map((trip) => (
          <div
            key={trip.id}
            className="group relative overflow-hidden bg-white border border-slate-200 
                       shadow-sm hover:shadow-xl hover:-translate-y-1 
                       transition-all duration-300"
          >
            {/* IMAGE */}
            <div className="relative h-56 overflow-hidden">
              <Image
                src={trip.image}
                alt={trip.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />

              {/* HOVER OVERLAY */}
              <div
                className="absolute inset-0 bg-linear-to-t from-black/60 via-black/20 to-transparent 
                           opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              />

              {/* BADGE */}
              <span className="absolute top-4 left-4 bg-white/90 backdrop-blur 
                               text-[#173F4B] text-xs font-medium px-3 py-1 ">
                {trip.badge}
              </span>

              {/* PRICE */}
              <span className="absolute bottom-4 right-4 bg-[#173F4B] text-white 
                               text-sm font-semibold px-4 py-1.5  
                               shadow-lg backdrop-blur">
                {trip.price}
              </span>
            </div>

            {/* CONTENT */}
            <div className="p-5 space-y-3">
              <div>
                <h4 className="text-base font-semibold text-slate-900">
                  {trip.title}
                </h4>
                <p className="text-sm text-slate-500">
                  {trip.location}
                </p>
              </div>

              <div className="flex justify-between text-xs text-slate-500">
                <span>{trip.date}</span>
                <span>{trip.duration}</span>
              </div>

              {/* CTA */}
              <button
                className="mt-4 w-full border border-[#173F4B] py-2 
                           text-sm font-medium text-[#f8fcfd] transition 
                           hover:bg-[#f7f9fa] hover:text-[#173F4B] bg-[#173F4B]"
              >
                View Trip Details
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
