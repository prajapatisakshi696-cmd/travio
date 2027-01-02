"use client";
import { useEffect, useState } from "react";
import { userData } from "@/app/user-profile/(components)/data/userData";


export default function EditContactInfo() {
  const [data, setData] = useState({
    email: userData.email,
    phone: userData.phone,
    location: userData.location,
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
    <section className="bg-white p-6 rounded-lg shadow">
      <h2 className="text-lg font-semibold mb-4">Contact Information</h2>

      <div className="space-y-3">
        <input
          type="email"
          placeholder="Email address"
          value={data.email}
          onChange={(e) => setData({ ...data, email: e.target.value })}
          className="w-full border p-2 rounded"
        />

        <input
          type="tel"
          placeholder="Phone number"
          value={data.phone}
          onChange={(e) => setData({ ...data, phone: e.target.value })}
          className="w-full border p-2 rounded"
        />

        <input
          type="text"
          placeholder="City"
          value={data.location}
          onChange={(e) => setData({ ...data, location: e.target.value })}
          className="w-full border p-2 rounded"
        />
      </div>
    </section>
  );
}
