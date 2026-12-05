import Image from "next/image";

type Photo = {
  id: number;
  src: string;
  alt: string;
};

const photos: Photo[] = [
  { id: 1, src: "/photos/photo1.jpg", alt: "Goa Sunset view" },
  { id: 2, src: "/photos/photo2.jpg", alt: "Manali View" },
  { id: 3, src: "/photos/photo3.jpg", alt: "Rajasthan" },
  { id: 4, src: "/photos/photo4.jpg", alt: "Rajasthan" },
];

export default function TravelPhotos() {
  return (
    <section
      className="
        grid
        grid-cols-3
        auto-rows-[180px]
        gap-3
        max-md:grid-cols-2
        max-sm:grid-cols-1
      "
    >
      {photos.map((photo, index) => (
        <div
          key={photo.id}
          className={`
            relative
            overflow-hidden
            
            ${index === 0 ? "row-span-2 max-md:row-span-1" : ""}
          `}
        >
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            className="object-cover transition-transform duration-300 hover:scale-105"
          />
        </div>
      ))}
    </section>
  );
}
