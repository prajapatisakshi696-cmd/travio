import Image from "next/image";

type TripCardProps = {
  title: string;
  location: string;
  date: string;
  travelers: number;
  image: string;
  price?: string;
  description?: string;
  highlights?: string[];
  status?: string;
};

export default function TripCard({
  title,
  location,
  date,
  travelers,
  image,
  price,
  description,
  highlights,
  status,
}: TripCardProps) {
  const isCompleted = status === "completed";
  
  // Traveler profile photos
  const travelerPhotos = [
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80",
    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80",
    "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&q=80",
    "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&q=80",
    "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80",
    "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=100&q=80",
    "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100&q=80",
    "https://images.unsplash.com/photo-1463453091185-61582044d556?w=100&q=80",
    "https://images.unsplash.com/photo-1503443207922-dff7d543fd0e?w=100&q=80",
    "https://images.unsplash.com/photo-1506277886164-e25aa3f4ef7f?w=100&q=80",
  ];
  
  return (
    <div className="flex flex-col md:flex-row gap-6 rounded-xl border border-gray-200 bg-white p-5 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
      {/* Image */}
      <div className="relative w-full md:w-64 md:h-64 h-64 overflow-hidden rounded-lg flex-shrink-0">
        <Image
          src={image}
          alt={`${title} trip image`}
          fill
          className="object-cover transition-transform duration-500 hover:scale-110"
          sizes="(max-width: 768px) 100vw, 256px"
        />
        {price && (
          <div className={`absolute top-3 right-3 ${isCompleted ? 'bg-gradient-to-r from-gray-500 to-gray-600' : 'bg-gradient-to-r from-green-500 to-emerald-600'} text-white px-3 py-1.5 rounded-full font-bold text-sm shadow-lg`}>
            {price}
          </div>
        )}
        {isCompleted && (
          <div className="absolute top-3 left-3 bg-green-500 text-white px-3 py-1.5 rounded-full font-bold text-xs shadow-lg">
            ✓ Completed
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col justify-between">
        <div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
          
          {description && (
            <p className="text-sm text-gray-600 mb-3">{description}</p>
          )}

          <div className="flex flex-wrap items-center gap-3 text-sm text-gray-600 mb-3">
            <span className="flex items-center gap-1">📍 {location}</span>
            <span className="flex items-center gap-1">📅 {date}</span>
            <span className="flex items-center gap-1">👥 {travelers} joined</span>
          </div>

          {highlights && highlights.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-3">
              {highlights.map((highlight, i) => (
                <span key={i} className={`${isCompleted ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'} px-3 py-1 rounded-full text-xs font-medium`}>
                  ✓ {highlight}
                </span>
              ))}
            </div>
          )}

          <div className="flex items-center gap-2">
            <div className="flex -space-x-2">
              {[...Array(Math.min(travelers, 5))].map((_, i) => (
                <div
                  key={i}
                  className="relative h-8 w-8 rounded-full border-2 border-white overflow-hidden shadow-md hover:scale-110 transition-transform"
                >
                  <Image
                    src={travelerPhotos[i % travelerPhotos.length]}
                    alt={`Traveler ${i + 1}`}
                    fill
                    className="object-cover"
                    sizes="32px"
                  />
                </div>
              ))}
            </div>
            <span className="text-sm text-gray-600 font-medium">
              +{travelers} travelers
            </span>
          </div>
        </div>

        <div className="flex gap-3 mt-4">
          <button className="flex-1 rounded-lg bg-[#173F4B] hover:bg-[#12323E] px-4 py-2.5 text-sm font-semibold text-white transition shadow-md">
            {isCompleted ? 'View Memories →' : 'View Details →'}
          </button>
          <button className="rounded-lg border-2 border-[#173F4B] px-4 py-2.5 text-sm font-semibold text-[#173F4B] transition hover:bg-[#173F4B] hover:text-white">
            ❤️
          </button>
        </div>
      </div>
    </div>
  );
}
