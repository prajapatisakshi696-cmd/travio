"use client";

import { useState } from "react";

export default function ShareTripCard() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);

      // Reset feedback after 2 seconds
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error("Failed to copy link", error);
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: "Check out this trip",
        url: window.location.href,
      });
    } else {
      handleCopy();
    }
  };

  return (
    <div className="shadow-sm bg-white px-4 py-3 border space-y-4">
      <h3 className="text-sm font-medium text-gray-900">
        Share this trip
      </h3>

      <p className="text-sm text-gray-600">
        Invite your friends to join this trip by sharing the link.
      </p>

      <div className="flex gap-3">
        <button
          onClick={handleCopy}
          className="
            flex-1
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
          {copied ? "Copied!" : "Copy Link"}
        </button>

        <button
          onClick={handleShare}
          className="
            flex-1
            bg-[#173F4B]
            text-white
            py-2.5
            text-sm
            font-medium
            hover:opacity-90
            transition
          "
        >
          Share
        </button>
      </div>
    </div>
  );
}
