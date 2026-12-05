"use client";

import Image from "next/image";
import { galleryImages } from "../data/galleryData";

export default function GallerySection() {
  return (
    <section className="mt-14 px-2">
      {/* HEADER */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 text-center">
          Travel Gallery
        </h1>
        <p className="text-sm text-slate-500 mt-1 text-center">
          Moments captured from unforgettable journeys
        </p>
      </div>

      {/* GALLERY GRID */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
        {galleryImages.map((item) => (
          <div
            key={item.id}
            className="group relative overflow-hidden border border-slate-200 bg-white shadow-sm transition hover:shadow-md"
          >
            {/* IMAGE */}
            <Image
              src={item.src}
              alt={item.alt}
              width={400}
              height={300}
              className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />

            {/* HOVER OVERLAY */}
            <div className="absolute inset-0 flex items-end bg-linear-to-t from-black/50 via-black/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <span className="p-3 text-xs text-white tracking-wide">
                View photo
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
