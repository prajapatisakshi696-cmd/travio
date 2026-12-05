"use client";

import { useState } from "react";
import clsx from "clsx";
import TripsList from "./TripsList";
import ReviewsSection from "./ReviewsSection";
import TravelPhotos from "./travelphotos";
import UpcomingList from "./upcominglist";

const tabs = [
  { id: "upcoming", label: "Upcoming Trips Update" },
  { id: "past", label: "Past Trips" },
  { id: "reviews", label: "Reviews" },
  { id: "photos", label: "Travel Images" },
] as const;

type TabId = (typeof tabs)[number]["id"];

export default function ProfileTabs() {
  const [activeTab, setActiveTab] = useState<TabId>("upcoming");

  return (
    <div className="w-full">
      {/* Tab Bar */}
      <div className="flex border-b border-gray-200">
        {tabs.map((tab) => (
          <button
            key={tab.id}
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
              <span className="absolute inset-x-0 -bottom-px h-0.5 bg-[#173F4B]" />
            )}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="pt-6">
        {activeTab === "reviews" && <ReviewsSection />}

        {activeTab === "photos" && <TravelPhotos />}
        {activeTab === "upcoming" && <UpcomingList />}
        {activeTab === "past" && <TripsList />}
      </div>
    </div>
  );
}
