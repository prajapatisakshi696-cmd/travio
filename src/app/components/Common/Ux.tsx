"use client";
import { useState } from "react";

export default function FollowButton({
  initialCount = 120,
  initialFollowed = false,
}) {
  const [followed, setFollowed] = useState(initialFollowed);
  const [count, setCount] = useState(initialCount);

  const handleClick = () => {
    if (followed) {
      setCount(Math.max(0, count - 1)); // prevent negative count
    } else {
      setCount(count + 1);
    }
    setFollowed(!followed);
  };

  return (
    <div className="flex flex-col items-start gap-2">
      <button
        onClick={handleClick}
        aria-pressed={followed}
        className={`px-4 py-2 rounded transition-colors duration-300 ${
          followed
            ? "bg-gray-300 text-black hover:bg-gray-400"
            : "bg-blue-500 text-white hover:bg-blue-600"
        }`}
      >
        {followed ? "Following" : "Follow"}
      </button>

      <p className="text-sm text-gray-700">{count} Followers</p>
    </div>
  );
}

