"use client";
import React from 'react'
import { useRouter } from "next/navigation";


import { upcomingTripsData } from '@/app/user-profile/(components)/data/UpcomingTrips';
import PastTrips from '@/app/user-profile/(components)/myTrips/pastTrips/PastTrips';
import UpcomingTrips from '@/app/user-profile/(components)/myTrips/upcomingTrips/UpcomingTrips';
import { pastTripsData } from '@/app/user-profile/(components)/data/PastTrips';


type Tab = "upcomingTrips" | "pastTrips";

export default function Trips() {
    const [activeView, setActiveView] = React.useState<Tab>("upcomingTrips");
    const router = useRouter();

    const renderView = () => {
        switch (activeView) {
            case "upcomingTrips":
                return <>
                    {upcomingTripsData.map((trip) => <UpcomingTrips key={trip.id} trip={trip} />)}
                </>;;
            case "pastTrips":
                return <>
                    {pastTripsData.map((trip) => <PastTrips key={trip.id} trip={trip} />)}
                </>;
            default:
                return null;
        }
    };
    return (
        <div className='my-10  w-[98%] border-gray-300 border p-5 mx-5 '>
            <div className="mt-14 relative">

                <button
                    onClick={() => router.push("/user-profile/plan-trip")}
                    className='px-8 py-3 bg-[#173F4B] text-white cursor-pointer absolute  right-5'>
                    Plan New Trip
                </button>

                <div className="flex bg-white rounded-full ml-10 my-5 shadow-lg w-[30%]">
                    {[
                        { key: "upcomingTrips", label: "UpcomingTrips" },
                        { key: "pastTrips", label: "PastTrips" },
                    ].map((tab) => (
                        <button
                            key={tab.key}
                            onClick={() => setActiveView(tab.key as Tab)}
                            className={`flex-1 py-2 w-full text-md font-bold m-2 transition-all duration-300 cursor-pointer
                  ${activeView === tab.key
                                    ? "bg-gray-300 border-b rounded-full  border-1-[#173F4B] text-green-800"
                                    : "text-black/80 hover:text-red-600 hover:bg-white/10"
                                }`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>
            </div>
            {/* Content */}
            <div className=" mx-auto">
                {renderView()}
            </div>
        </div >
    )
}
