import itineraryData from "../../data/detailedItinerary.json";



export default function DetailedItinerary() {
  const { title, days } =
    itineraryData as DetailedItineraryData;

  return (
    <div className="bg-white shadow-sm px-6 py-4 border space-y-5">
      <h2 className="text-lg font-semibold text-gray-900">
        {title}
      </h2>

      {/* Timeline wrapper */}
      <div className="relative space-y-6">
        {/* Vertical line */}
        <div className="absolute left-4 top-0 h-full w-px bg-gray-200" />

        <span className="absolute -top-3 left-2 text-xs text-gray-500">
          Start
        </span>

        {days.map((item) => (
          <div
            key={item.day}
            className="relative flex items-center gap-4 transition-all duration-200 hover:translate-x-1"
          >

            {/* Timeline day circle */}
            <div className="relative z-10 h-8 w-8 rounded-full bg-[#173F4B] text-white flex items-center justify-center text-sm font-medium">
              {item.day}
            </div>

            {/* Content card */}
            <div className="flex-1 border px-4 py-3 space-y-2">
              <h3 className="text-sm font-medium text-gray-900">
                {item.title}
              </h3>

              <p className="text-sm text-gray-600 leading-relaxed">
                {item.description}
              </p>
            </div>
          </div>
        ))}
        <span className="absolute -bottom-3 left-2 text-xs text-gray-500">
          End
        </span>

      </div>
    </div>
  );
}
