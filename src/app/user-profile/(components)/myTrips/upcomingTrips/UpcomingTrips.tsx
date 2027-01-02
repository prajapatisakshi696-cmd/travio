"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { UpcomingTrip } from "@/app/user-profile/(components)/data/UpcomingTrips";
import { TiLocation, TiPlus } from "react-icons/ti";
import { TfiCalendar } from "react-icons/tfi";
import { Trip } from "@/app/user-profile/(components)/types/type";

interface TripCardProps {
    trip: UpcomingTrip;
}


export default function PastTrips({ trip }: TripCardProps) {
    const [trips, setTrips] = useState<Trip[]>([]);


   useEffect(() => {
  const saved = localStorage.getItem("trips");
  if (saved) {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- hydrate trips from browser storage.
    setTrips(JSON.parse(saved) as Trip[]);
  }
}, []);


    const upcomingTrips = trips.filter(t => t.status !== "completed");

    return (
        <section className="w-[98%] mx-auto my-6">
            <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
                <div className="flex flex-col md:flex-row gap-6">

                    {/* IMAGE */}
                    <div className="relative w-full md:w-56 h-55 rounded-lg overflow-hidden">
                        <Image
                            src={trip.image}
                            alt={trip.tourismName}
                            fill
                            className="object-cover"
                            priority={false}
                        />
                    </div>

                    {/* CONTENT */}
                    <div className="flex-1 relative">
                        {/* STATUS */}
                        <span className="absolute top-0 right-0 px-3 py-1 text-xs font-medium rounded-full border
              text-green-700 border-green-300 bg-green-50">
                            {trip.status}
                        </span>

                        {/* TITLE */}
                        <h3 className="text-lg font-semibold text-gray-900 mb-1">
                            {trip.tourismName}
                        </h3>

                        {/* LOCATION */}
                        <p className="text-sm text-gray-600 flex items-center gap-1 mb-2">
                            <TiLocation className="text-base" />
                            {trip.location}
                        </p>

                        {/* DURATION */}
                        <p className="text-sm text-gray-700 mb-2 flex items-center gap-1">
                            <TfiCalendar className="text-sm" />
                            <span>
                                {trip.duration.days} days (
                                {trip.duration.startDate} – {trip.duration.endDate})
                            </span>
                        </p>

                        {/* HIGHLIGHTS */}
                        <p className="text-sm text-gray-801 mb-2">
                            <span className="font-medium">Highlights:</span>{" "}
                            {trip.highlights.join(", ")}
                        </p>

                        {/* DESCRIPTION */}
                        <p className="text-sm text-gray-801 leading-relaxed mb-3">
                            <span className="font-medium">Description:</span>{" "}
                            {trip.description}
                        </p>

                        {/* GROUP */}

                        <div className="flex items-center justify-between mt-4">
                            <div className="text-sm text-gray-700 font-medium">
                                Group Size: {trip.groupSize}
                                <div className="flex -space-x-1">
                                    {/* Show only the first 3 members */}
                                    {trip.groupMembers.slice(0, 3).map((member) => (
                                        <Image
                                            key={member.id}
                                            src={member.image}
                                            alt={member.name}
                                            width={24}
                                            height={24}
                                            className="rounded-full h-8 w-8 border-2 border-white object-cover inline-block"
                                        />
                                    ))}

                                    {/* Show the + badge if there are more than 3 members */}
                                    {trip.groupMembers.length > 3 && (
                                        <div className="flex items-center justify-center w-8 h-8 rounded-full border-2 border-white bg-[#F5FBFA] text-md font-bold text-gray-600">
                                            <TiPlus className="text-md" /> {trip.groupMembers.length - 3}
                                        </div>
                                    )}
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
