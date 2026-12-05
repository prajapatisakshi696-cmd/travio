"use client";

import { useState } from "react";


export default function HostedByCard({ hostInfo }: HostedByCardProps) {
  const [isOpen, setIsOpen] = useState(false);

  const initials = hostInfo.name
    .split(" ")
    .map((word) => word[0])
    .join("");

  return (
    <div className="shadow-sm bg-white px-4 py-3 border space-y-4">
      <h3 className="text-sm font-medium text-gray-900">
        Hosted by
      </h3>

      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="h-12 w-12 rounded-full bg-gray-200 flex items-center justify-center text-sm font-medium text-gray-600">
          {initials}
        </div>

        <div>
          <p className="text-sm font-medium text-gray-900">
            {hostInfo.name}
          </p>
          <p className="text-xs text-gray-500">
            {hostInfo.role}
          </p>
        </div>
      </div>

      {/* Rating */}
      <div className="text-sm">
        <span className="text-[#173F4B] font-medium">
          ★ {hostInfo.rating}
        </span>
        <span className="text-gray-500">
          {" "}({hostInfo.positivePercentage}% positive)
        </span>
      </div>

      {/* Expandable section */}
      {isOpen && (
        <div className="text-sm text-gray-600 space-y-2">
          <p>{hostInfo.description}</p>

          <p className="text-xs text-gray-500">
            Verified host • Active community member
          </p>
        </div>
      )}

      {/* Action */}
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="
          w-full
          border
          py-2.5
          text-sm
          font-medium
          text-[#173F4B]
          border-[#173F4B]
          hover:bg-gray-300
          transition
        "
      >
        {isOpen ? "Hide Profile" : "View Profile"}
      </button>
    </div>
  );
}
