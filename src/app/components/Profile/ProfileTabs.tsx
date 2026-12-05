"use client";

import { useState } from "react";
import clsx from "clsx";
import TripsList from "../Trips/TripsList";
import PastTripsList from "../Trips/PastTripsList";
import ReviewsSection from "../Reviews/ReviewsSection";
import TravelPhotos from "../Trips/travelphotos";

const tabs = [
  { id: "upcoming", label: "Upcoming Trips Update" },
  { id: "past", label: "Past Trips" },
  { id: "reviews", label: "Reviews" },
  { id: "photos", label: "Travel Images" },
] as const;

type TabId = (typeof tabs)[number]["id"];

export default function ProfileTabs() {
  const [activeTab, setActiveTab] = useState<TabId>(tabs[0].id);

  return (
    <div className="w-full">
      {/* Tab Bar */}
      <div className="flex border-b border-gray-200" role="tablist">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            role="tab"
            aria-selected={activeTab === tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={clsx(
              "relative px-4 py-3 text-sm font-medium transition-colors",
              activeTab === tab.id
                ? "text-gray-900"
                : "text-gray-500 hover:text-gray-700"
            )}
          >
            {tab.label}

            {/* Active Indicator */}
            {activeTab === tab.id && (
              <span className="absolute inset-x-0 -bottom-px h-0.5 bg-rose-500 transition-all" />
            )}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="pt-6">
        {activeTab === "reviews" && <ReviewsSection />}
        {activeTab === "photos" && <TravelPhotos />}
        {activeTab === "upcoming" && <TripsList />}
        {activeTab === "past" && <PastTripsList />}
      </div>
    </div>
  );
}
