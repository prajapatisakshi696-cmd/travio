"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const PlanTripPage = () => {
  const router = useRouter();

  const [form, setForm] = useState({
    title: "",
    location: "",
    startDate: "",
    endDate: "",
    highlights: "",
    description: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const saveTrip = () => {
    const newTrip = {
      id: crypto.randomUUID(),
      ...form,
      status: "planning",
    };

    const saved = localStorage.getItem("trips");
    const trips = saved ? JSON.parse(saved) : [];

    localStorage.setItem("trips", JSON.stringify([newTrip, ...trips]));

    router.push("/user-profile");
  };

  return (
    <section className="max-w-3xl mx-auto my-10 bg-white p-6 rounded-xl shadow">
      <h1 className="text-2xl font-semibold mb-6">Plan New Trip</h1>

      <div className="grid gap-4">
        <input name="title" placeholder="Trip Title" onChange={handleChange} className="input" />
        <input name="location" placeholder="Location" onChange={handleChange} className="input" />
        <div className="flex gap-4">
          <input type="date" name="startDate" onChange={handleChange} className="input" />
          <input type="date" name="endDate" onChange={handleChange} className="input" />
        </div>
        <input name="highlights" placeholder="Highlights" onChange={handleChange} className="input" />
        <textarea name="description" placeholder="Description" onChange={handleChange} className="input" />

        <div className="flex justify-end gap-3">
          <button onClick={() => router.back()} className="px-4 py-2 text-gray-500">
            Cancel
          </button>
          <button onClick={saveTrip} className="px-6 py-2 bg-[#163C4B] text-white rounded">
            Save Trip
          </button>
        </div>
      </div>
    </section>
  );
};

export default PlanTripPage;
