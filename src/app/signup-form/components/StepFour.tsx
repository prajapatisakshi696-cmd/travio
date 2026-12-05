"use client";
 
import { useState } from "react";
import { StepProps } from "../type/type";
 
const MAX_TRAVEL_STYLES = 3;
 
/* Available travel styles */
const travelStyles = ["Solo", "Friends", "Family", "Couple", "Group"];
 
/* Available interests */
const interests = [
  "Nutrition",
  "Piano",
  "Music",
  "Guitar",
  "Concerts",
  "Socializing",
  "Photography",
  "Videography",
  "Film",
  "Cycling",
  "Reading",
  "Wellness",
  "Craft Beer",
];
 
export default function StepFour({ userData, onNext }: StepProps) {
  const [selected, setSelected] = useState<string[]>(userData.travelStyle || []);
  const [selectedInterests, setSelectedInterests] = useState<string[]>(userData.interests || []);
  const [error, setError] = useState("");
 
  /* Toggle travel style selection (max 3) */
  const toggleStyle = (style: string) => {
    if (selected.includes(style)) {
      setSelected((prev) => prev.filter((s) => s !== style));
      setError("");
      return;
    }
    if (selected.length >= MAX_TRAVEL_STYLES) {
      setError(`You can select up to ${MAX_TRAVEL_STYLES} travel styles only`);
      return;
    }
    setError("");
    setSelected((prev) => [...prev, style]);
  };
 
  const toggleInterest = (interest: string) => {
    setSelectedInterests((prev) =>
      prev.includes(interest)
        ? prev.filter((i) => i !== interest)
        : [...prev, interest]
    );
  };
 
  const handleContinue = () => {
    if (selected.length === 0) {
      setError("Please select at least one travel style");
      return;
    }
    if (selectedInterests.length === 0) {
      setError("Please select at least one interest");
      return;
    }
    setError("");
    onNext({ travelStyle: selected, interests: selectedInterests });
  };
 
  return (
    <>
      <h1 className="mb-2 text-2xl font-bold text-gray-800">Your Travel Style</h1>
      <p className="mb-6 text-sm text-gray-500">
        Select your preferred travel styles (up to {MAX_TRAVEL_STYLES})
      </p>
 
      <div className="mb-6 flex flex-wrap gap-3">
        {travelStyles.map((style) => (
          <button
            key={style}
            type="button"
            onClick={() => toggleStyle(style)}
            aria-pressed={selected.includes(style)}
            className={`rounded-lg border px-4 py-2 text-sm font-medium transition ${
              selected.includes(style)
                ? "border-[#173F4B] bg-[#173F4B] text-white"
                : "border-gray-300 text-gray-700 hover:border-[#173F4B]/50"
            }`}
          >
            {style}
          </button>
        ))}
      </div>
 
      {/* Interests Section */}
      <div className="mt-5">
        <h1 className="mb-1 text-2xl font-bold text-gray-800">Your Interests</h1>
        <p className="mb-4 text-sm text-gray-500">
          What do you enjoy while traveling?
        </p>
 
        <div className="flex flex-wrap gap-3">
          {interests.map((interest) => (
            <button
              key={interest}
              type="button"
              onClick={() => toggleInterest(interest)}
              aria-pressed={selectedInterests.includes(interest)}
              className={`rounded-lg border px-4 py-2 text-sm font-medium transition ${
                selectedInterests.includes(interest)
                  ? "border-[#173F4B] bg-[#173F4B] text-white"
                  : "border-gray-300 text-gray-700 hover:border-[#173F4B]/50"
              }`}
            >
              {interest}
            </button>
          ))}
        </div>
      </div>
 
      {error && (
        <p className="mb-2 mt-4 text-sm font-medium text-red-500">{error}</p>
      )}
 
      {/* AI Tip */}
      <div className="mt-6 rounded-lg border border-[#173F4B]/20 bg-[#173F4B]/10 px-4 py-3">
        <p className="text-sm text-[#173F4B]">
          <span className="font-semibold">AI Tip:</span> Based on your profile,
          we recommend exploring <span className="font-medium">Beach</span>,{" "}
          <span className="font-medium">Culture</span>, and{" "}
          <span className="font-medium">Photography</span>.
        </p>
      </div>
 
      <div className="mt-4 border-t border-gray-200 pt-4" />
 
      <button
        type="button"
        onClick={handleContinue}
        className="w-full rounded-lg bg-[#173F4B] py-3 text-sm font-semibold text-white transition hover:bg-[#12323E]"
      >
        Continue
      </button>
    </>
  );
}