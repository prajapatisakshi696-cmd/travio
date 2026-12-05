// Trip Banner Component
type TopBannerData = {
    title: string;
    location: string;
    dates: string;
    duration: string;
    image: string;
};


// left Side Components

// Type definitions for Trip Overview component
type TripDetailItem = {
  title: string;
  value: string;
};

type TripOverviewData = {
  title: string;
  description: string;
  route: string;
  dates: string;
  budget: string;
  travelers: string;
  details: TripDetailItem[];
};

// Type definitions for Trip Highlights component
type TripHighlightsData = {
  title: string;
  highlights: string[];
};

// Type definitions for Detailed Itinerary component
type ItineraryDay = {
  day: number;
  title: string;
  description: string;
};

type DetailedItineraryData = {
  title: string;
  days: ItineraryDay[];
};

// Type definitions for Cancellation Policy component
type CancellationPolicyData = {
  title: string;
  points: string[];
};

// Type definitions for Safety Information component
type SafetyInformationData = {
  title: string;
  points: string[];
};

// Type definitions for SimiLar Trips component
type SimilarTrip = {
  name: string;
  duration: string;
  price: string;
  thumbnail: string;
};

type SimilarTripsData = {
  title: string;
  trips: SimilarTrip[];
};


// right Side Components (Sidebar)
// Type definitions for PriceCard component
type PriceInfo = {
  currency: string;
  price: number;
  startDate: string;
  duration: string;
  spotsLeft: number;
};

type PriceCardProps = {
  priceInfo: PriceInfo;
};

type Message = {
  sender: "organizer" | "user";
  text: string;
};

// Type definitions for HostedByCard component
type HostInfo = {
  name: string;
  role: string;
  rating: number;
  positivePercentage: number;
  description: string;
};

type HostedByCardProps = {
  hostInfo: HostInfo;
};

// Type definitions for Joined Travelers component
type Traveler = {
  name: string;
  rating: number;
};

type JoinedTravelersCardProps = {
  travelers: Traveler[];
};

// Type definitions for Trip Roadmap component
type RoutePoint = {
  name: string;
};

type TripRoadmapProps = {
  routePoints: RoutePoint[];
};

// Type definitions for Share Trips Card component (is theres any)