"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Heart, MapPin, Users, Globe } from "lucide-react"; // Optional icons
import ProfileTabs from "../Profile/ProfileTabs";
import AboutSection from "../About/AboutSrction"; // Fixed typo: AboutSrction → AboutSection
import SimilarTravelers from "../About/SimilarTravelers";
import Ux from "./Ux"; // Assuming you'll use the improved FollowButton

export default function ProfileUI() {
  const [followed, setFollowed] = useState(true);
  const [likesCount, setLikesCount] = useState(245); // Added likes counter
  const router = useRouter();

  const handleFollowClick = () => {
    setFollowed(!followed);
    // You could add API call here
  };

  const handleJoinTrip = () => {
    router.push("/SimilarTravelers");
  };

  const handleLike = () => {
    setLikesCount(prev => prev + 1);
    // Show a toast notification instead of alert for better UX
    // toast.success("You liked this profile!");
  };

  // Mock data - you might want to move this to props
  const profileData = {
    name: "Shivam Yadav",
    title: "Traveler",
    countriesVisited: 12,
    currentLocation: "UP, India",
    followersCount: 100000,
    bio: "Adventure seeker, photographer, and food lover exploring the world one country at a time.",
  };

  return (
    <div className="min-h-screen bg-[#EAF5F3]">
      {/* Header Section with improved gradient overlay */}
      <header className="relative h-64 md:h-72">
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent z-10" />
        <img
          src="/2.jpeg"
          alt="Beautiful sunset"
          className="absolute inset-0 h-full w-full object-cover"
          loading="lazy"
        />
        
        {/* Profile Image */}
        <div className="absolute bottom-0 left-4 md:left-8 transform translate-y-1/2 z-20">
          <div className="relative group">
            <img
              src="/goa.jpeg"
              alt={`Profile picture of ${profileData.name}`}
              className="h-32 w-32 md:h-40 md:w-40 rounded-lg object-cover border-4 border-white shadow-xl transition-transform group-hover:scale-105"
            />
            <div className="absolute inset-0 rounded-lg bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
        </div>
        
        {/* Action Buttons */}
        <div className="absolute bottom-6 right-4 md:right-8 flex flex-wrap gap-3 z-20">
          <button
            className="flex items-center gap-2 rounded-md px-5 py-2.5 text-sm text-white font-semibold shadow-sm hover:opacity-90 transition-all active:scale-95"
            style={{ backgroundColor: 'red' }}
            
          >
            <Heart size={16} fill="currentColor" />
            Follow
          </button>
         

          <button
            className="flex items-center gap-2 rounded-md bg-red-300 px-5 py-2.5 text-sm text-white font-semibold hover:bg-red-700 transition-colors shadow-sm"
            onClick={handleJoinTrip}
          >
            <Users size={16} />
            Join Trip
          </button>

          <button
            className="flex items-center gap-2 rounded-md px-5 py-2.5 text-sm text-white font-semibold shadow-sm hover:opacity-90 transition-all active:scale-95"
            style={{ backgroundColor: '#128596' }}
            onClick={handleLike}
          >
            <Heart size={16} fill="currentColor" />
            Like ({likesCount})
          </button>
        </div>
      </header>

      {/* Profile Info Section */}
      <section className="bg-white border-b border-gray-200 pt-14 md:pt-16 pb-6">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900">{profileData.name}</h1>
              <div className="mt-2 flex flex-wrap items-center gap-2 text-gray-600">
                <span className="flex items-center gap-1 text-lg font-medium">
                  <Globe size={16} />
                  {profileData.title}
                </span>
                <span className="text-gray-400">•</span>
                <span className="flex items-center gap-1 text-lg">
                  <MapPin size={16} />
                  {profileData.countriesVisited} countries visited
                </span>
                <span className="text-gray-400 hidden md:inline">•</span>
                <span className="flex items-center gap-1 text-sm text-gray-500 mt-1 md:mt-0">
                  <MapPin size={14} />
                  Currently in {profileData.currentLocation}
                </span>
              </div>
              <p className="mt-3 text-gray-600 max-w-2xl">{profileData.bio}</p>
            </div>
            
            {/* Stats Section */}
            <div className="flex gap-6 mt-4 md:mt-0">
              <div className="text-center">
                <p className="text-2xl font-bold text-gray-900">{profileData.countriesVisited}</p>
                <p className="text-sm text-gray-500">Countries</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-gray-900">245</p>
                <p className="text-sm text-gray-500">Posts</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-gray-900">1.2K</p>
                <p className="text-sm text-gray-500">Following</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 md:px-6 py-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <aside className="space-y-6 lg:col-span-1">
            <AboutSection />
          </aside>
          
          <div className="lg:col-span-2">
            <ProfileTabs />
          </div>
        </div>
      </main>

      {/* Similar Travelers at Bottom */}
      <section className="mx-auto max-w-7xl px-4 md:px-6 pb-12">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Similar Travelers</h2>
          <p className="text-gray-600 mt-1">Connect with other adventurers who share your interests</p>
        </div>
        <SimilarTravelers />
      </section>
    </div>
  );
}

// Enhanced Card component
function Card({ title, children, icon }: { title: string; children: React.ReactNode; icon?: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-center gap-3 mb-4">
        {icon && <div className="text-blue-600">{icon}</div>}
        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
      </div>
      <div className="text-gray-700">{children}</div>
    </div>
  );
}

export { Card };