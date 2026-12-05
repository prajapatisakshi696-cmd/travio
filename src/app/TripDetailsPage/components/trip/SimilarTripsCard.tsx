import similarTripsData from "../../data/similarTrips.json";



export default function SimilarTripsCard() {
  const { title, trips } =
    similarTripsData as SimilarTripsData;


  return (
    <div className="h-full w-full border px-4 py-3 bg-white overflow-hidden flex flex-col">

      <h3 className="text-sm font-medium text-gray-900">
        {title}
      </h3>

      <div className="space-y-1 gap-4 h-full flex flex-row max-w-auto overflow-x-auto py-2 ">
        {trips.map((trip, index) => (
          <div
            key={index}
            className="
              flex flex-col
              items-center gap-3
              border
              px-3
              hover:bg-gray-300
              transition
              cursor-pointer
              shadow-sm
              w-48
              flex-shrink-0
            "
          >
            {/* Thumbnail */}
            <div className=" py-1.5 w-full h-40 overflow-hidden">

              <img
                src={trip.thumbnail}
                alt={trip.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Trip info */}
            {/* flex-1 min-w-0 */}
            <div className="flex-1 px-4 py-3 space-y-1">
              <p className="text-sm font-medium text-gray-800 truncate">
                {trip.name}
              </p>

              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>{trip.duration}</span>
                <span className="text-[#173F4B] font-medium">
                  {trip.price}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
