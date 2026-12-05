"use client";


export default function TripRoadmap({ routePoints, }: TripRoadmapProps) {
  return (
    <div className="bg-white p-4 py-3 space-y-7 border shadow-sm">
      <h3 className="text-sm font-medium text-gray-900">
        Trip Roadmap
      </h3>

      <div className="relative w-full h-[140px] sm:h-[160px] md:h-[180px] overflow-hidden bg-[#F5FBFA] ring-1 ring-gray-200">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-200 to-gray-100" />

        <svg
          className="absolute inset-0"
          viewBox="0 30 100 100"
          preserveAspectRatio="xMidYMid meet"
        >
          <polyline
            points="20,60 50,40 80,60"
            fill="none"
            stroke="#173F4B"
            strokeWidth="1.5"
            strokeLinecap="round"
            className="sm:stroke-[1.5] stroke-[1]"
          />
          <circle cx="20" cy="60" r="2" fill="#173F4B" /> {/* Starting Circle */}

          <circle cx="50" cy="40" r="2" fill="#173F4B" />

          <circle cx="80" cy="60" r="2" fill="#173F4B" />{/* Ending Circle */}
        </svg>
      </div>

      <div className="h-px bg-[#F5FBFA]" />

      <div className="flex flex-wrap gap-2 text-s text-gray-700">
        {routePoints.map((point, index) => (
          <span
            key={index}
            className="px-3 py-1 bg-[#F5FBFA] text-gray-600 text-xs"
          >
            {index === 0 && "Start · "}
            {point.name}
            {index === routePoints.length - 1 && " · End"}
          </span>
        ))}
      </div>
    </div>
  );
}
