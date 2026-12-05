import { PastTrip } from "@/app/agency-profile/data/pastTrips";
import Image from "next/image";



interface TripCardProps {
  trip: PastTrip;
}

export default function TripCard({ trip }: TripCardProps) {
  return (
    <div className="bg-white overflow-hidden shadow-md hover:shadow-lg hover:-translate-y-2 transition-all duration-300 cursor-pointer">
      {/* Image */}
      <div className="relative w-full h-48 bg-gray-200">
        <Image
          src={trip.image}
          alt={trip.tourismName}
          fill
          className="object-cover"
          quality={100}
          priority={false}
          placeholder="blur"
          blurDataURL="data:{trip.image}"
        />
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Header with Title and Rating */}
        <div className="flex justify-between items-start gap-2 mb-3">
          <h3 className="text-lg font-semibold text-gray-900 flex-1">
            {trip.tourismName}
          </h3>
          <div className="bg-yellow-500 text-white px-3 py-1 rounded-full text-sm font-semibold whitespace-nowrap flex items-center gap-1">
            <span>⭐</span>
            {trip.rating}
          </div>
        </div>

        {/* Location */}
        <div className="flex items-center gap-2 text-red-600 text-sm mb-3">
          <span>📍</span>
          <span>{trip.location}</span>
        </div>

        {/* Meta Info */}
        <div className="grid grid-cols-2 gap-3 mb-3">
          <div className="flex items-center gap-2 text-gray-600 text-sm">
            <span>📅</span>
            <span>{trip.duration.days} days</span>
          </div>
          <div className="flex items-center gap-2 text-gray-600 text-sm">
            <span>👥</span>
            <span>{trip.groupSize} people</span>
          </div>
        </div>

        {/* Description */}
        <p className="text-sm text-gray-600 line-clamp-2 mb-3">
          {trip.description}
        </p>

        {/* Highlights */}
        <div className="flex flex-wrap gap-2 mb-4">
          {trip.highlights.map((highlight) => (
            <span
              key={highlight}
              className="bg-[#F5FBFA] text-gray-800 px-3 py-1 rounded-full text-xs font-medium"
            >
              {highlight}
            </span>
          ))}
        </div>

        {/* Footer */}
        <div className="flex justify-between items-center pt-3 border-t border-gray-200">
          <div className="text-lg font-bold text-green-600">
            ₹{trip.totalCost.toLocaleString("en-IN")}
          </div>
          <span className="bg-green-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
            ✓ Visited
          </span>
        </div>
      </div>
    </div>
  );
}