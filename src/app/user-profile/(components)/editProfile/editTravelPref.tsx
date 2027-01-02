import { useEffect, useState } from "react";
import { userData } from "@/app/user-profile/(components)/data/userData";
import { MdOutlineTravelExplore, MdLanguage } from "react-icons/md";
import { IoCloseOutline } from "react-icons/io5";

const EditTravelPref = () => {
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>([]);
  const [newInterest, setNewInterest] = useState("");
  const [newLanguage, setNewLanguage] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("profileData");
    if (saved) {
      const parsed = JSON.parse(saved);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- hydrate preferences from browser storage.
      setSelectedInterests(parsed.interests || []);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- hydrate preferences from browser storage.
      setSelectedLanguages(parsed.languages || []);
    } else {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- provide defaults before the user edits preferences.
      setSelectedInterests(userData.PersonalInfo.interests);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- provide defaults before the user edits preferences.
      setSelectedLanguages(userData.PersonalInfo.languages);
    }
  }, []);

  const toggleItem = (
    name: string,
    list: string[],
    setList: React.Dispatch<React.SetStateAction<string[]>>
  ) => {
    setList(prev =>
      prev.includes(name)
        ? prev.filter(i => i !== name)
        : [...prev, name]
    );
  };

const saveChanges = () => {
  localStorage.setItem(
    "profileData",
    JSON.stringify({
      interests: selectedInterests,   // string[]
      languages: selectedLanguages,   // string[]
    })
  );

  alert("Preferences saved!");
};


  return (
    <section className="w-[98%] mx-auto my-6">
      <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
        <h2 className="text-xl font-semibold mb-6">Edit Travel Preferences</h2>

        {/* INTERESTS */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <MdOutlineTravelExplore className="text-xl text-gray-400" />
            <h4 className="text-sm font-semibold">Travel Style & Interests</h4>
          </div>

          <div className="flex flex-wrap gap-2 mb-4">
            {userData.PersonalInfo.interests.map((item) => {
              const isSelected = selectedInterests.includes(item);
              return (
                <button
                  key={item}
                  onClick={() =>
                    toggleItem(item, selectedInterests, setSelectedInterests)
                  }
                  className={`px-4 py-1.5 text-xs rounded-full border flex items-center gap-2
                    ${
                      isSelected
                        ? "bg-[#173F4B] text-white border-[#173F4B]"
                        : "bg-[#EAF5F3] text-gray-500 border-gray-200"
                    }`}
                >
                  {item}
                  <IoCloseOutline
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedInterests(prev =>
                        prev.filter(i => i !== item)
                      );
                    }}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* LANGUAGES */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <MdLanguage className="text-xl text-gray-400" />
            <h4 className="text-sm font-semibold">Languages Spoken</h4>
          </div>

          <div className="flex flex-wrap gap-2 mb-4">
            {userData.PersonalInfo.languages.map((item) => {
              const isSelected = selectedLanguages.includes(item);
              return (
                <button
                  key={item}
                  onClick={() =>
                    toggleItem(item, selectedLanguages, setSelectedLanguages)
                  }
                  className={`px-4 py-1.5 text-xs rounded-full border
                    ${
                      isSelected
                        ? "bg-[#173F4B] text-white border-[#173F4B]"
                        : "bg-[#EAF5F3] text-gray-500 border-gray-200"
                    }`}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex justify-end gap-3 pt-6 border-t">
          <button
            onClick={saveChanges}
            className="px-6 py-2 bg-[#173F4B] text-white rounded-lg"
          >
            Save Changes
          </button>
        </div>
      </div>
    </section>
  );
};

export default EditTravelPref;
