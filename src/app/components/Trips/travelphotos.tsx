import Image from "next/image";

type Photo = {
  id: number;
  src: string;
  alt: string;
};

const photos: Photo[] = [
  { id: 1, src: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800&q=80", alt: "Goa Beach Sunset" },
  { id: 2, src: "https://images.unsplash.com/photo-1605649487212-47bdab064df7?w=800&q=80", alt: "Manali Snow Mountains" },
  { id: 3, src: "https://images.unsplash.com/photo-1477587458883-47145ed94245?w=800&q=80", alt: "Rajasthan Desert" },
  { id: 4, src: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800&q=80", alt: "Kerala Backwaters" },
  { id: 5, src: "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800&q=80", alt: "Taj Mahal Agra" },
  { id: 6, src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80", alt: "Ladakh Mountains" },
  { id: 7, src: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=800&q=80", alt: "Rishikesh River" },
  { id: 8, src: "https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=800&q=80", alt: "Varanasi Ghats" },
  { id: 9, src: "https://images.unsplash.com/photo-1566552881560-0be862a7c445?w=800&q=80", alt: "Mumbai Gateway" },
  { id: 10, src: "https://images.unsplash.com/photo-1548013146-72479768bada?w=800&q=80", alt: "Jaipur Amber Fort" },
  { id: 11, src: "https://images.unsplash.com/photo-1599661046289-e31897846e41?w=800&q=80", alt: "Udaipur Lake Palace" },
  { id: 12, src: "https://images.unsplash.com/photo-1598948485421-33a1655d3c18?w=800&q=80", alt: "Hampi Ruins" },
  { id: 13, src: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&q=80", alt: "Andaman Beach" },
  { id: 14, src: "https://images.unsplash.com/photo-1586339277861-b0b895343ba5?w=800&q=80", alt: "Kashmir Valley" },
  { id: 15, src: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=800&q=80", alt: "Mysore Palace" },
  { id: 16, src: "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=800&q=80", alt: "Darjeeling Tea Gardens" },
  { id: 17, src: "https://images.unsplash.com/photo-1558431382-27e303142255?w=800&q=80", alt: "Kolkata Victoria Memorial" },
  { id: 18, src: "https://images.unsplash.com/photo-1626808642875-0aa545482dfb?w=800&q=80", alt: "Ooty Hill Station" },
  { id: 19, src: "https://images.unsplash.com/photo-1596402184320-417e7178b2cd?w=800&q=80", alt: "Pangong Lake Ladakh" },
  { id: 20, src: "https://images.unsplash.com/photo-1571115177098-24ec42ed204d?w=800&q=80", alt: "Shimla Mall Road" },
  { id: 21, src: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&q=80", alt: "Coorg Coffee Plantations" },
  { id: 22, src: "https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=800&q=80", alt: "Jodhpur Blue City" },
  { id: 23, src: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800&q=80", alt: "Nainital Lake" },
  { id: 24, src: "https://images.unsplash.com/photo-1587135941948-670b381f08ce?w=800&q=80", alt: "Agra Fort" },
  { id: 25, src: "https://images.unsplash.com/photo-1605649487212-47bdab064df7?w=800&q=80", alt: "Munnar Tea Estates" },
  { id: 26, src: "https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=800&q=80", alt: "Pushkar Camel Fair" },
  { id: 27, src: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=800&q=80", alt: "Khajuraho Temples" },
  { id: 28, src: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800&q=80", alt: "Alleppey Backwaters" },
  { id: 29, src: "https://images.unsplash.com/photo-1624138784614-87fd1b6528f8?w=800&q=80", alt: "Ranthambore Tiger" },
  { id: 30, src: "https://images.unsplash.com/photo-1596854407944-bf87f6fdd49e?w=800&q=80", alt: "Spiti Valley" },
];

export default function TravelPhotos() {
  return (
    <div className="space-y-4">
      <section
        className="
          grid
          grid-cols-2
          sm:grid-cols-3
          md:grid-cols-4
          lg:grid-cols-5
          gap-4
        "
      >
        {photos.map((photo, index) => (
          <div
            key={photo.id}
            className="relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all cursor-pointer aspect-square"
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              className="object-cover transition-transform duration-500 hover:scale-110"
              sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, 20vw"
              priority={index < 6}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300">
              <div className="absolute bottom-3 left-3 right-3">
                <p className="text-white text-sm font-bold drop-shadow-lg">{photo.alt}</p>
                <div className="flex gap-2 mt-2">
                  <button className="bg-white/90 backdrop-blur-sm text-gray-900 px-3 py-1 rounded-full text-xs font-semibold hover:bg-white transition">
                    ❤️ Like
                  </button>
                  <button className="bg-white/90 backdrop-blur-sm text-gray-900 px-3 py-1 rounded-full text-xs font-semibold hover:bg-white transition">
                    💬 Comment
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </section>
      
      <div className="text-center mt-6">
        <button className="bg-[#173F4B] hover:bg-[#12323E] text-white px-8 py-3 rounded-full font-bold transition shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
          View All {photos.length} Photos →
        </button>
      </div>
    </div>
  );
}