"use client";

import { useEffect, useState } from "react";
import { userData } from "@/app/user-profile/(components)/data/userData";

export default function EditPersonalInfo() {
  const [data, setData] = useState({
    name: userData.name,
    location: userData.location,
    occupation: userData.occupation,
    DOB: userData.DOB,
    about: userData.about,
  });

  // ✅ Load saved data if exists
  useEffect(() => {
    const saved = localStorage.getItem("profileData");
    if (saved) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- hydrate the editable form from browser storage.
      setData({
        ...userData,           // 👈 default (Meloni Yadav)
        ...JSON.parse(saved),  // 👈 edited values override
      });
    }
  }, []);

  // ✅ Save on change
  useEffect(() => {
    localStorage.setItem("profileData", JSON.stringify(data));
  }, [data]);

  return (
    <section className="bg-white p-6  shadow">
      <h2 className="text-lg font-semibold mb-4">Personal Information</h2>

      <div className="space-y-3">
        <input
          type="text"
          placeholder="Full name"
          value={data.name}
          onChange={(e) => setData({ ...data, name: e.target.value })}
          className="w-full border p-2 "
        />
        <input
          type="text"
          placeholder="Occupation"
          value={data.occupation}
          onChange={(e) => setData({ ...data, occupation: e.target.value })}
          className="w-full border p-2 "
        />
        <input
          type="text"
          placeholder="Date of Birth"
          value={data.DOB}
          onChange={(e) => setData({ ...data, DOB: e.target.value })}
          className="w-full border p-2 "
        />
       
        <input
          type="text"
          placeholder="Location"
          value={data.location}
          onChange={(e) => setData({ ...data, location: e.target.value })}
          className="w-full border p-2 "
        />

        <textarea
          placeholder="About yourself"
          rows={4}
          value={data.about}
          onChange={(e) => setData({ ...data, about: e.target.value })}
          className="w-full border p-2 "
        />
      </div>
    </section>
  );
}
