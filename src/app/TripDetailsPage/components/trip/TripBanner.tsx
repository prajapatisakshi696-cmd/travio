"use client";

import { useRouter } from "next/navigation";
import bannerData from "../../data/tripBanner.json";


export default function TopBanner() {
    const { title, location, dates, duration, image } =
        bannerData as TopBannerData;

    const router = useRouter();


    return (
        <div className="relative w-full h-60 sm:h-[300px] overflow-hidden opacity-80">
            {/* Background image */}
            <img
                src={image}
                alt={title}
                className="absolute inset-0 w-full h-full object-cover"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/40" />

            <button
                onClick={() => router.back()}
                className="
            absolute
            top-4
            left-4
            z-10
            flex
            items-center
            gap-2
            bg-none
            px-3
            py-1.5
            text-m
            text-white
            hover:text-black
            transition
        "
            >
                ← Back
            </button>


            {/* Content */}
            <div className="relative h-full flex flex-col justify-end px-6 py-3 text-white space-y-1.5">
                <h1 className="text-4xl sm:text-5xl  font-semibold">
                    {title}
                </h1>

                <p className="text-lg opacity-90">
                    {location}
                </p>

                <div className="flex gap-4 text-lg opacity-90">
                    <span>{dates}</span>
                    <span>• {duration}</span>

                </div>
            </div>
        </div>
    );
}
