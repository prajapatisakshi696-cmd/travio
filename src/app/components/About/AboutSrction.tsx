"use client";

import InterestTags from "./InterestTags";
import LanguageSelector from "./LanguageSelector";
import TravelStyle from "./TravelStyle";

export default function AboutSection() {
  return (
    <section className="w-full space-y-6">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">About</h1>
      <p className="text-gray-600 leading-relaxed mb-6">
        Passionate traveler and cultural enthusiast, always seeking exciting shared travel adventures. 
        I&apos;m committed to creating unforgettable experiences and genuine connections around the globe.
      </p>
      <LanguageSelector />
      <TravelStyle />
      <InterestTags />
    </section>
  );
}
