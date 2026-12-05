"use client";

import { useState } from "react";



export default function PriceCard({ priceInfo }: PriceCardProps) {

  const [joined, setJoined] = useState(false);
  const isFull = priceInfo.spotsLeft === 0;

  const handleJoin = () => {
    if (isFull) return;
    setJoined((prev) => !prev);
  };


  const buttonLabel = isFull
    ? "Trip Full"
    : joined
      ? "Leave Trip"
      : "Join Trip";

  const handleChat = () => {
    setIsChatOpen(true);
  };


  const [isChatOpen, setIsChatOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: "organizer",
      text: "Hi! Feel free to ask anything about the trip.",
    },
  ]);

  return (
    <div className=" bg-white p-4 py-3 border shadow-sm space-y-6">

      {/* Price */}
      <div>
        <p className="text-m font-medium text-gray-900">Price per person</p>
        <p className="text-2xl font-semibold text-[#173F4B]">
          {priceInfo.currency}{priceInfo.price}
        </p>
      </div>

      {/* Trip meta */}
      <div className="space-y-2 text-m text-gray-600">
        <div className="flex justify-between">
          <span>Start Date</span>
          <span>{priceInfo.startDate}</span>
        </div>
        <div className="flex justify-between">
          <span>Duration</span>
          <span>{priceInfo.duration}</span>
        </div>

        {/* Availability */}
        <div className="flex justify-between text-m text-gray-600">
          <span>Spots Available</span>
          {isFull ? (
            <span className="text-red-600 font-medium">
              No spots left
            </span>
          ) : (
            <span className="text-green-400 font-medium">
              {priceInfo.spotsLeft} remaining
            </span>
          )}
        </div>
      </div>

      {/* CTA */}
      <button
        onClick={handleJoin}
        disabled={isFull}
        className={`
          w-full
          py-3
          text-sm
          font-medium
          transition
          ${isFull
            ? "bg-red-100 text-red-600 cursor-not-allowed"
            : joined
              ? "bg-gray-300 text-gray-700 hover:bg-gray-400"
              : "bg-[#173F4B] text-white hover:opacity-90"
          }
        `}
      >
        {buttonLabel}
      </button>

      {/* Secondary action */}
      <button
        onClick={handleChat}
        className="
          w-full
          border
          py-2.5
          text-m
          font-medium
          text-[#173F4B]
          border-[#173F4B]
          hover:bg-gray-300
          transition
        "
      >
        Chat with organizer
      </button>
      {isChatOpen && (
        <div className="fixed bottom-8 right-6 z-50">
          <div className="bg-white w-[320px] shadow-2xl border p-4 space-y-3">

            {/* Header */}
            <div className="flex justify-between items-center">
              <h3 className="text-gray-500 text-sm font-medium">
                Chat with organizer
              </h3>
              <button
                onClick={() => setIsChatOpen(false)}
                className="text-gray-500 text-sm"
              >
                ✕
              </button>
            </div>

            {/* Messages */}
            <div className="border border-gray-300 p-2 h-40 overflow-y-auto space-y-2 text-sm">
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`
                  max-w-[80%]
                  px-3
                  py-2
                  text-sm
                  ${msg.sender === "organizer"
                      ? "bg-gray-300 text-gray-800"
                      : "bg-[#173F4B] text-white ml-auto"
                    }
                `}
                >
                  {msg.text}
                </div>
              ))}
            </div>

            {/* Input */}
            <div className="flex gap-2">
              <input
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Type your message..."
                className="
                  text-gray-900
                  flex-1
                  border
                  px-3
                  py-2
                  text-sm
                  focus:outline-none
                  focus:ring-2
                  focus:ring-[#173F4B]/30
                "
              />
              <button
                onClick={() => {
                  if (!message.trim()) return;

                  setMessages((prev) => [
                    ...prev,
                    {
                      sender: "user",
                      text: message,
                    },
                  ]);
                  setMessage("");
                }}

                className="
                  bg-[#173F4B]
                  text-white
                  px-4
                  py-2
                  text-sm
                  font-medium
                  hover:opacity-90
                  transition
                "
              >
                Send
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
