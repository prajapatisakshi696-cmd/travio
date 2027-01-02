import { userData } from "@/app/user-profile/(components)/data/userData";
import { TiMail, TiLocationOutline, TiDevicePhone } from "react-icons/ti";
import { useEffect, useState } from "react";


type ProfileData = {
  email: string;
  location: string;
  phone: string;
};


const ContactInfo = () => {
   // ✅ SINGLE source of state
    const [profile, setProfile] = useState<ProfileData>(userData);
  
    // ✅ Merge localStorage over default (Meloni Yadav)
  useEffect(() => {
      const saved = localStorage.getItem("profileData");
      if (saved) {
        const parsed = JSON.parse(saved);
        // eslint-disable-next-line react-hooks/set-state-in-effect -- hydrate profile details from browser storage.
        setProfile({
          ...userData,   // 👈 default (Meloni Yadav)
          ...parsed,     // 👈 edited values override
        });
      }
    }, []);
  return (
    <section className="w-[98%] mx-auto my-6">
      <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
        
        {/* HEADER */}
        <h2 className="text-xl font-semibold text-gray-900 mb-6">
          Contact Information
        </h2>

        {/* CONTACT DETAILS */}
        <div className="space-y-4">
          {/* EMAIL */}
          <div className="flex items-center gap-4">
            <TiMail className="text-xl text-gray-400" />
            <div>
              <p className="text-sm text-gray-500">Email</p>
              <p className="font-medium text-gray-900">
                {profile.email}
              </p>
            </div>
          </div>

          {/* PHONE */}
          <div className="flex items-center gap-4">
            <TiDevicePhone className="text-xl text-gray-400" />
            <div>
              <p className="text-sm text-gray-500">Phone</p>
              <p className="font-medium text-gray-900">
                {profile.phone}
              </p>
            </div>
          </div>

          {/* LOCATION */}
          <div className="flex items-center gap-4">
            <TiLocationOutline className="text-xl text-gray-400" />
            <div>
              <p className="text-sm text-gray-500">Location</p>
              <p className="font-medium text-gray-900">
                {profile.location}
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default ContactInfo;
