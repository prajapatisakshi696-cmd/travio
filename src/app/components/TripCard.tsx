import Image from "next/image";

type TripCardProps = {
  title: string;
  location: string;
  date: string;
  travelers: number;
  image: string;
  ShowJoinTrip: boolean;
};

export default function TripCard({
  title,
  location,
  date,
  travelers,
  image,
  ShowJoinTrip,
}: TripCardProps) {
  return (
    <div className="flex gap-6 border border-gray-200 p-5 shadow-sm">
      {/* Image */}
      <div className="relative h-36 w-56 flex-shrink-0 overflow-hidden ">
        <Image src={image} alt={title} fill className="object-cover" />
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">{title}</h3>

          <div className="mt-2 flex flex-wrap items-center gap-4 text-sm text-gray-500">
            <span className="flex items-center gap-1">📍 {location}</span>
            <span className="flex items-center gap-1">📅 {date}</span>
            <span className="flex items-center gap-1">👥 {travelers}</span>
          </div>

          {/* Travelers */}
          <div className="mt-3 flex items-center gap-2">
            <div className="flex -space-x-2">
              {[...Array(3)].map((_, i) => (
                <div
                  key={i}
                  className="h-7 w-7 rounded-full border-2 border-white bg-gray-300"
                />
              ))}
            </div>
            <span className="text-sm text-gray-500">
              {travelers} travelers joined
            </span>
          </div>
        </div>
        {/* Button */}{" "}
        <div className="flex gap-4 ">
          {ShowJoinTrip && (
            <button className="mt-4 w-fit  px-4 py-2 text-sm font-medium bg-[#173F4B] text-white transition hover:bg-[#12323E]">
              Join trip
            </button>
          )}
          <button className="mt-4 w-fit border border-[#173F4B] px-4 py-2 text-sm font-medium text-[#173F4B] transition hover:bg-gray-200">
            View trip details
          </button>
        </div>
      </div>
    </div>
  );
}
