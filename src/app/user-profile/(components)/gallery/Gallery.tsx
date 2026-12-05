"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Upload, X } from "lucide-react";

const initialImages = [
  { id: 1, src: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800&q=80" },
  { id: 2, src: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&q=80" },
  { id: 3, src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80" },
  { id: 4, src: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&q=80" },
  { id: 5, src: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=800&q=80" },
  { id: 6, src: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=800&q=80" },
  { id: 7, src: "https://images.unsplash.com/photo-1539635278303-d4002c07eae3?w=800&q=80" },
  { id: 8, src: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=800&q=80" },
];

export default function Gallery() {
  const [images, setImages] = useState(initialImages);
  const [showAll, setShowAll] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Handle Upload
  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;

    const files = Array.from(e.target.files);
    const newImages = files.map((file, index) => ({
      id: Date.now() + index,
      src: URL.createObjectURL(file),
    }));

    setImages((prev) => [...newImages, ...prev]);
  };
  const visibleImages = showAll ? images : images.slice(0, 4);
  return (
    <section className="max-w-9xl mx-auto px-9 py-10">
      {/* HEADER */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-slate-900">
            Travel Gallery
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            {images.length} photos from trips
          </p>
        </div>

        {/* Upload Button with Icon */}
        <button
          onClick={() => fileInputRef.current?.click()}
          className="flex items-center gap-2  bg-[#173F4B] px-4 py-2 text-sm font-medium text-white hover:bg-[#12323E] transition"
        >
          <Upload size={16} />
          Upload Photos
        </button>

        {/* Hidden File Input */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          multiple
          hidden
          onChange={handleUpload}
        />
      </div>

      {/* GALLERY GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {visibleImages.map((img) => (
          <div
            key={img.id}
            className="group relative overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm"
          >
            <div className="relative h-56 w-full">
              <Image
                src={img.src}
                alt="Travel photo"
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>

            {/* Hover Overlay */}
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition" />
          </div>
        ))}
      </div>

      {/* LOAD MORE */}
      {!showAll && images.length > 4 && (
        <div className="mt-8 flex justify-center">
          <button
            onClick={() => setShowAll(true)}
            className=" border border-[#173F4B] px-6 py-2 text-sm font-medium text-slate-900 hover:bg-slate-600 hover:text-white transition"
          >
            Load More
          </button>
        </div>
      )}
    </section>
  );
}
