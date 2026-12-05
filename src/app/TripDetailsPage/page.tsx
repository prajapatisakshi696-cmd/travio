import TripRoadmap from "./components/trip/TripRoadmap";
import PriceCard from "./components/trip/PriceCard";
import HostedByCard from "./components/trip/HostedByCard";
import JoinedTravelersCard from "./components/trip/JoinedTravelersCard";
import ShareTripCard from "./components/trip/ShareTripCard";
import TripOverview from "./components/trip/TripOverview";
import TripHighlights from "./components/trip/TripHighlights";
import SimilarTripsCard from "./components/trip/SimilarTripsCard";
import CancellationPolicyCard from "./components/trip/CancellationPolicyComponent";
import SafetyInformationCard from "./components/trip/SafetyInformationCard";
import DetailedItinerary from "./components/trip/DetailedItinerary";
import TripBanner from "./components/trip/TripBanner";

import priceInfo from "./data/priceInfo.json";
import hostInfo from "./data/hostInfo.json";
import travelers from "./data/travelers.json";

export default function TripDetailsPage() {
  const routePoints = [
    { name: "Seminyak" },
    { name: "Ubud" },
    { name: "Nusa Penida" },
  ];

  return (
    <div className="min-h-screen bg-[#EAF5F3]"> {/* Full page background */}
      <TripBanner />
      <div className="max-w-9xl mx-auto px-4 sm:px-4 lg:px-10 py-8"> {/* Container with padding */}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12"> {/* Main grid layout */}
          <div className="lg:col-span-2 max-w-4.25xl space-y-6"> {/* Left main content area */}

            {/* Left side content placeholders */}
            <TripOverview />
            <TripHighlights />
            <DetailedItinerary />


            <div className="grid grid-cols-2 gap-x-4 gap-y-4">
              <CancellationPolicyCard />
              <SafetyInformationCard />
            </div>

            <div className="gap-10 w-full max-w-auto flex">
              <SimilarTripsCard />
            </div>
          </div>
          <div className="space-y-5 lg:max-w-m lg:sticky lg:top-6 h-fit">

            {/* Sidebar with TripRoadmap */}
            <PriceCard priceInfo={priceInfo} />
            <HostedByCard hostInfo={hostInfo} />
            <JoinedTravelersCard travelers={travelers} />
            <TripRoadmap routePoints={routePoints} />
            <ShareTripCard />
          </div>
        </div>
      </div>
    </div>
  );
}