"use client";

export default function TravelStyle() {
  const travelStyles = ["Cultural", "Budget-friendly", "Eco-per Smartly"];

  return (
    <div className="w-full bg-gradient-to-br from-green-50 via-teal-50 to-cyan-50 p-6 rounded-xl shadow-md border border-green-100">
      <h2 className="text-xl font-semibold mb-4 text-green-900">Travel Style</h2>
      <div className="flex flex-wrap gap-3">
        {travelStyles.map((style) => (
          <span
            key={style}
            className="px-5 py-2.5 bg-white border-2 border-green-300 text-green-700 rounded-full font-medium shadow-sm"
          >
            {style}
          </span>
        ))}
      </div>
    </div>
  );
}
