import { userData } from "@/app/user-profile/(components)/data/userData";
import { TiLocationOutline } from "react-icons/ti";
import { MdWorkOutline, MdCake } from "react-icons/md";
import { useEffect, useState } from "react";
import { HiOutlineUser } from "react-icons/hi";


type ProfileData = {
  name: string;
  location: string;
  about: string;
  DOB: string;
  occupation?: string;
};


const PersonalInfo = () => {
  // ✅ SINGLE source of state
    const [profile, setprofile] = useState<ProfileData>(userData);
  
    // ✅ Merge localStorage over default (Meloni Yadav)
  useEffect(() => {
      const saved = localStorage.getItem("profileData");
      if (saved) {
        const parsed = JSON.parse(saved);
        // eslint-disable-next-line react-hooks/set-state-in-effect -- hydrate profile details from browser storage.
        setprofile({
          ...userData,   // 👈 default (Meloni Yadav)
          ...parsed,     // 👈 edited values override
        });
      }
    }, []);
  return (
    <section className="w-[98%] mx-auto my-6">
      <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
        {/* HEADER */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900">
            Personal Information
          </h2>
        </div>

        {/* INFO GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          {/* NAME */}
          <div className="flex items-start gap-3">
            <HiOutlineUser className="text-xl text-gray-400 mt-1" />
            <div>
              <p className="text-sm text-gray-500">Name</p>
              <p className="font-medium text-gray-900">{profile.name}</p>
            </div>
          </div>

          {/* OCCUPATION */}
          <div className="flex items-start gap-3">
            <MdWorkOutline className="text-xl text-gray-400 mt-1" />
            <div>
              <p className="text-sm text-gray-500">Occupation</p>
              <p className="font-medium text-gray-900">
                {profile.occupation}
              </p>
            </div>
          </div>

          {/* DOB */}
          <div className="flex items-start gap-3">
            <MdCake className="text-xl text-gray-400 mt-1" />
            <div>
              <p className="text-sm text-gray-500">Date of Birth</p>
              <p className="font-medium text-gray-900">
                {profile.DOB}
              </p>
            </div>
          </div>

          {/* LOCATION */}
          <div className="flex items-start gap-3">
            <TiLocationOutline className="text-xl text-gray-400 mt-1" />
            <div>
              <p className="text-sm text-gray-500">Location</p>
              <p className="font-medium text-gray-900">
                {profile.location}
              </p>
            </div>
          </div>
        </div>

        {/* ABOUT */}
        <div>
          <p className="text-sm text-gray-500 mb-1">About</p>
          <p className="text-black-800 leading-relaxed">
            {profile.about}
          </p>
        </div>
      </div>
    </section>
  );
};

export default PersonalInfo;
