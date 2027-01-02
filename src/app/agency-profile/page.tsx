"use client";

import { useState } from "react";
import AgencyBanner from "./components/AgencyBanner";
import AgencyStats from "./components/AgencyStats";
import AgencyAbout from "./components/AgencyAbout";
import AgencyServices from "./components/AgencyServices";
import AgencyCertifications from "./components/AgencyCertifications";
import AgencyContactCard from "./components/AgencyContactCard";
import PastTripsGallery from "./components/PastTripsGallery";
import UpcomingTrips from "./components/UpcomingTrips";
import Reviews from "./components/Reviews";
import GallerySection from "./components/GallerySection";
import AgencyContactForm from "./components/contact";
import SimilarAgencies from "./components/SimilarAgencies";
import { agency, whyChooseUs } from "./data/agencyData";

type Tab = "upcoming" | "past" | "gallery" | "reviews";

export default function AgencyProfilePage() {
  const [activeView, setActiveView] = useState<Tab>("upcoming");

  const renderView = () => {
    switch (activeView) {
      case "upcoming":
        return <UpcomingTrips />;
      case "past":
        return <PastTripsGallery />;
      case "gallery":
        return <GallerySection />;
      case "reviews":
        return <Reviews />;
      default:
        return null;
    }
  };

  return (
    <main className="page-wrapper">
      {/* HERO */}
      <AgencyBanner agency={agency} />
      <AgencyStats stats={agency.stats} />
      {/* MAIN CONTENT */}
      <section className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-10 items-start px-5">
        {/* LEFT */}
        <div>
          <AgencyAbout agency={agency} />
          <AgencyServices services={agency.services} />
          <AgencyCertifications certifications={agency.certifications} />
        </div>

        {/* RIGHT SIDEBAR*/}
        <aside className="sticky top-28 self-start">
          <AgencyContactCard
            contact={agency.contact}
            whyChooseUs={whyChooseUs}
          />
        </aside>
      </section>

      <section className="mt-20">
        <p className="mx-auto mb-5 max-w-4xl rounded-xl border border-amber-200 bg-amber-50 px-5 py-3 text-center text-sm text-amber-900">
          Demo preview: agency details, sample trips, and sample cards below are illustrative and are not verified partner listings.
        </p>
        {/* Tabs */}
        <div className="flex justify-center mb-12">
          <div className="flex bg-[#173F4B] p-2 shadow-lg w-full max-w-5xl">
            {[
              { key: "upcoming", label: "Upcoming Trips" },
              { key: "past", label: "Past Trips" },
              { key: "gallery", label: "Gallery" },
              { key: "reviews", label: "Reviews" },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveView(tab.key as Tab)}
                className={`flex-1 px-6 py-3 text-sm font-medium transition-all duration-300
                  ${
                    activeView === tab.key
                      ? "bg-white text-[#173F4B]"
                      : "text-white/80 hover:text-white hover:bg-white/10"
                  }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div className="max-w-7xl mx-auto px-5">
          {renderView()}
        </div>
      </section>

      <section className="mt-24">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-slate-900">
            Similar Travel Agencies
          </h2>
          <p className="mt-3 text-sm text-slate-500 max-w-xl mx-auto">
            Discover other trusted agencies offering similar travel experiences
          </p>
        </div>

        <div className="flex gap-10 overflow-x-auto px-5 justify-center">
          <SimilarAgencies />
        </div>
      </section>

      {/* CONTACT FORM */}
      <section id="agency-contact" className="mt-24 max-w-3xl mx-auto px-5">
        <AgencyContactForm />
      </section>
    </main>
  );
}
