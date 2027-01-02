"use client";

import { useEffect, useState } from "react";
import { userData } from "@/app/user-profile/(components)/data/userData";


export default function EditSocial() {
  const [data, setData] = useState({
      insta: userData.socialMedia.insta,
      fb: userData.socialMedia.fb,
      twitter: userData.socialMedia.twitter,
      website: userData.socialMedia.website,
    });
  
    // ✅ Load saved data if exists
    useEffect(() => {
      const saved = localStorage.getItem("socialMedia");
      if (saved) {
        // eslint-disable-next-line react-hooks/set-state-in-effect -- hydrate the editable form from browser storage.
        setData({
          ...userData.socialMedia,           // 👈 default (Meloni Yadav)
          ...JSON.parse(saved),  // 👈 edited values override
        });
      }
    }, []);
  
    // ✅ Save on change
    useEffect(() => {
      localStorage.setItem("socialMedia", JSON.stringify(data));
    }, [data]);
  
  return (
    <section className="bg-white p-6 rounded-lg shadow">
      <h2 className="text-lg font-semibold mb-4">Social Links</h2>

      <div className="space-y-3">
        <input
          type="text"
          placeholder="Instagram username"
          value={data.insta}
          onChange={(e) => setData({ ...data, insta: e.target.value })}
          className="w-full border p-2 rounded"
        />
        <input
          type="text"
          placeholder="Facebook username"
          value={data.fb}
          onChange={(e) => setData({ ...data, fb: e.target.value })}
          className="w-full border p-2 rounded"
        />

        <input
          type="text"
          placeholder="Twitter / X username"
          value={data.twitter}
          onChange={(e) => setData({ ...data, twitter: e.target.value })}
          className="w-full border p-2 rounded"
        />

        <input
          type="text"
          placeholder="LinkedIn profile URL"
          value={data.website}
          onChange={(e) => setData({ ...data, website: e.target.value })}
          className="w-full border p-2 rounded"
        />
      </div>
    </section>
  );
}
