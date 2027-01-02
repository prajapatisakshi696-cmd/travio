"use client";

import { useEffect, useState } from "react";
import { userData } from "@/app/user-profile/(components)/data/userData";



export default function EditEmergContact() {
  const [data, setData] = useState({
    name: userData.EmergencyContact.name,
    relation: userData.EmergencyContact.relation,
    email: userData.EmergencyContact.email,
    contact : userData.EmergencyContact.phone
  });

  // ✅ Load saved data if exists
  useEffect(() => {
    const saved = localStorage.getItem("EmergencyContact");
    if (saved) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- hydrate the editable form from browser storage.
      setData({
        ...userData,           
        ...JSON.parse(saved),  
      });
    }
  }, []);

  // ✅ Save on change
  useEffect(() => {
    localStorage.setItem("EmergencyContact", JSON.stringify(data));
  }, [data]);

  return (
    <section className="bg-white p-6 rounded-lg shadow">
      <h2 className="text-lg font-semibold mb-4">Emergency Contact Information</h2>

      <div className="space-y-3">
        <input
          type="text"
          placeholder="Full name"
          value={data.name}
          onChange={(e) => setData({ ...data, name: e.target.value })}
          className="w-full border p-2 rounded"
        />

        <input
          type="text"
          placeholder="Relation"
          value={data.relation}
          onChange={(e) => setData({ ...data, relation: e.target.value })}
          className="w-full border p-2 rounded"
        />
        <input
          type="text"
          placeholder="Contact"
          value={data.contact}
          onChange={(e) => setData({ ...data, contact: e.target.value })}
          className="w-full border p-2 rounded"
        />

        <textarea
          placeholder="Email"
          rows={4}
          value={data.email}
          onChange={(e) => setData({ ...data, email: e.target.value })}
          className="w-full border p-2 rounded"
        />
      </div>
    </section>
  );
}
