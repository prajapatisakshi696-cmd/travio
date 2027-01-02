import { userData } from "@/app/user-profile/(components)/data/userData";
import { MdOutlineTravelExplore, MdLanguage } from "react-icons/md";
import { useEffect, useState } from "react";

type ProfileData = {
  interests: string[];
  languages: string[];
};

const TravelPref = () => {
  const [profile, setProfile] = useState<ProfileData>({
    interests: [],
    languages: [],
  });

  useEffect(() => {
    const saved = localStorage.getItem("profileData");
    if (saved) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- hydrate preferences from browser storage.
      setProfile(JSON.parse(saved));
    } else {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- provide default preferences when none are saved.
      setProfile({
        interests: userData.PersonalInfo.interests,
        languages: userData.PersonalInfo.languages,
      });
    }
  }, []);

  return (
    <section className="w-[98%] mx-auto my-6">
      <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">
          Travel Preferences
        </h2>

        {/* INTERESTS */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-3">
            <MdOutlineTravelExplore className="text-xl text-gray-400" />
            <h4 className="text-sm font-semibold text-gray-800">
              Travel Style & Interests
            </h4>
          </div>

          <div className="flex flex-wrap gap-2">
            {userData.PersonalInfo.interests.map((interest) => {
              const normalizedInterests = (profile.interests || [])
                .filter(i => typeof i === "string")
                .map(i => i.toLowerCase());
              const isSelected = normalizedInterests.includes(interest.toLowerCase());

              return (
                <span
                  key={interest}
                  className={`px-3 py-1 text-xs font-medium rounded-full border
                    ${isSelected
                      ? "bg-[#173F4B] border-[#173F4B] text-white"
                      : "bg-[#F5FBFA] border-gray-200 text-gray-500"
                    }`}
                >
                  {interest}
                </span>
              );
            })}
          </div>
        </div>

        {/* LANGUAGES */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <MdLanguage className="text-xl text-gray-400" />
            <h4 className="text-sm font-semibold text-gray-800">
              Languages Spoken
            </h4>
          </div>

          <div className="flex flex-wrap gap-2">
            {userData.PersonalInfo.languages.map((language) => {
              const isSelected = profile.languages
                .map(l => l.toLowerCase())
                .includes(language.toLowerCase());

              return (
                <span
                  key={language}
                  className={`px-3 py-1 text-xs font-medium rounded-full border
                    ${isSelected
                      ? "bg-[#173F4B] border-[#173F4B] text-white"
                      : "bg-[#F5FBFA] border-gray-200 text-gray-500"
                    }`}
                >
                  {language}
                </span>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TravelPref;
