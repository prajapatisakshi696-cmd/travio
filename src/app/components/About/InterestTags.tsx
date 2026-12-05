"use client";
import { useState } from "react";

export default function InterestTags() {
  const allInterests = ["Hiking", "Photography", "Food Culture"];
  const [selected, setSelected] = useState<string[]>([]);

  const toggleInterest = (item: string) => {
    setSelected((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
    );
  };

  return (
    <div className="w-full bg-gradient-to-br from-purple-50 via-pink-50 to-rose-50 p-6 rounded-xl shadow-md border border-purple-100">
      <h2 className="text-xl font-semibold mb-4 text-purple-900">Interests</h2>
      <div className="flex flex-wrap gap-3">
        {allInterests.map((item) => (
          <button
            key={item}
            onClick={() => toggleInterest(item)}
            className={`px-5 py-2.5 border-2 rounded-full transition font-medium shadow-sm ${
              selected.includes(item)
                ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white border-transparent shadow-lg scale-105"
                : "bg-white border-purple-300 text-purple-700 hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50"
            }`}
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );
}
