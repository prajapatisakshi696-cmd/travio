"use client";

import { useState } from "react";
import { pastTripsData, PastTrip } from "../data/pastTrips";
import TripCard from "./TripCard";

type FilterType = "all" | "budget" | "group";

export default function PastTripsGallery() {
  const [activeFilter, setActiveFilter] = useState<FilterType>("all");

  // Filter logic
  const getFilteredTrips = (): PastTrip[] => {
    switch (activeFilter) {
      case "budget":
        return pastTripsData.filter((trip) => trip.totalCost <= 20000);
      case "group":
        return pastTripsData.filter((trip) => trip.groupSize >= 5);
      default:
        return pastTripsData;
    }
  };

  const filteredTrips = getFilteredTrips();

  // Stats
  const stats = {
    totalTrips: pastTripsData.length,
    totalDays: pastTripsData.reduce((sum, trip) => sum + trip.duration.days, 0),
    totalSpent: pastTripsData.reduce((sum, trip) => sum + trip.totalCost, 0),
    avgRating: (
      pastTripsData.reduce((sum, trip) => sum + trip.rating, 0) /
      pastTripsData.length
    ).toFixed(1),
  };

  const filterButtons: Array<{ label: string; value: FilterType }> = [
    { label: "All Trips", value: "all" },
    { label: "Budget Friendly", value: "budget" },
    { label: "Group Trips", value: "group" },
  ];

  return (
    <section className="mt-12">
      <div className="max-w-6xl mx-auto px-4">
        {/* HEADER */}
        <div className="text-center mb-14">
          <h2 className="text-3xl font-semibold text-slate-900">
            Past Adventures
          </h2>
          <p className="mt-2 text-sm text-slate-500 max-w-md mx-auto">
            A look back at journeys we’ve proudly completed
          </p>
        </div>

        {/* STATS */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-14">
          {[
            { value: stats.totalTrips, label: "Trips Completed" },
            { value: stats.totalDays, label: "Days Traveled" },
            {
              value: `₹${(stats.totalSpent / 100000).toFixed(1)}L`,
              label: "Total Spend",
            },
            { value: stats.avgRating, label: "Average Rating" },
          ].map((stat, idx) => (
            <div
              key={idx}
              className="bg-white border border-slate-200 p-6 text-center 
                         shadow-sm hover:shadow-md transition"
            >
              <div className="text-2xl font-semibold text-[#173F4B]">
                {stat.value}
              </div>
              <div className="mt-1 text-xs uppercase tracking-wide text-slate-500">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* FILTERS */}
        <div className="flex justify-center gap-3 mb-14 flex-wrap">
          {filterButtons.map((btn) => (
            <button
              key={btn.value}
              onClick={() => setActiveFilter(btn.value)}
              className={`px-6 py-2 text-sm font-medium transition-all
                ${
                  activeFilter === btn.value
                    ? "bg-[#173F4B] text-white shadow"
                    : "bg-white text-[#173F4B] border border-[#173F4B]/40 hover:bg-[#173F4B]/10"
                }`}
            >
              {btn.label}
            </button>
          ))}
        </div>

        {/* TRIPS */}
        {filteredTrips.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-slate-500 text-lg">
              No trips found. Start planning your next adventure!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTrips.map((trip) => (
              <TripCard key={trip.id} trip={trip} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
