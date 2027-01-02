import { userData } from "@/app/user-profile/(components)/data/userData";
import { useEffect, useState } from "react";
import {
  TiSocialFacebook,
  TiSocialInstagram,
  TiSocialTwitter,
  TiSocialGooglePlus,
} from "react-icons/ti";


type SocialMedia = {
  insta: string;
  fb: string;
  twitter: string;
  website: string;
};



const Social = () => {
    // ✅ SINGLE source of state
    const [Social, setSocial] = useState<SocialMedia>(userData.socialMedia);
  
    // ✅ Merge localStorage over default (Meloni Yadav)
  useEffect(() => {
      const saved = localStorage.getItem("profileData");
      if (saved) {
        const parsed = JSON.parse(saved);
        // eslint-disable-next-line react-hooks/set-state-in-effect -- hydrate social links from browser storage.
        setSocial({
          ...userData.socialMedia,   // 👈 default (Meloni Yadav)
          ...parsed.socialMedia,     // 👈 edited values override
        });
      }
    }, []);
  
  return (
    <section className="w-[98%] mx-auto my-6">
      <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
        
        {/* HEADER */}
        <h2 className="text-xl font-semibold text-gray-900 mb-6">
          Social Media & Website
        </h2>

        {/* SOCIAL LINKS */}
        <div className="space-y-4">
          {/* FACEBOOK */}
          <div className="flex items-center gap-4">
            <TiSocialFacebook className="text-xl text-gray-400" />
            <div>
              <p className="text-sm text-gray-500">Facebook</p>
              <p className="font-medium text-gray-900 break-all">
                {userData.socialMedia.fb}
              </p>
            </div>
          </div>

          {/* INSTAGRAM */}
          <div className="flex items-center gap-4">
            <TiSocialInstagram className="text-xl text-gray-400" />
            <div>
              <p className="text-sm text-gray-500">Instagram</p>
              <p className="font-medium text-gray-900 break-all">
                {userData.socialMedia.insta}
              </p>
            </div>
          </div>

          {/* TWITTER */}
          <div className="flex items-center gap-4">
            <TiSocialTwitter className="text-xl text-gray-400" />
            <div>
              <p className="text-sm text-gray-500">Twitter</p>
              <p className="font-medium text-gray-900 break-all">
                {userData.socialMedia.twitter}
              </p>
            </div>
          </div>

          {/* WEBSITE */}
          <div className="flex items-center gap-4">
            <TiSocialGooglePlus className="text-xl text-gray-400" />
            <div>
              <p className="text-sm text-gray-500">Website</p>
              <p className="font-medium text-gray-900 break-all">
                {userData.socialMedia.website}
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Social;
