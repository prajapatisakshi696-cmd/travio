"use client";

import { useRouter } from "next/navigation";
import EditPersonalInfo from "@/app/user-profile/(components)/editProfile/editPersonalInfo";
import EditContactInfo from "@/app/user-profile/(components)/editProfile/editContactInfo";
import EditSocial from "@/app/user-profile/(components)/editProfile/editSocial";
import EditTravelPref from "@/app/user-profile/(components)/editProfile/editTravelPref";
import EditEmergContact from "@/app/user-profile/(components)/editProfile/editEmergContact";

export default function EditProfileForm() {
  const router = useRouter();

  return (
    <div className="space-y-6">
      <EditPersonalInfo />
      <EditContactInfo />
      <EditTravelPref />
      <EditSocial />
      <EditEmergContact />

      <button
        onClick={() => router.push("/user-profile")}
        className="bg-black text-white px-6 py-2 cursor-pointer hover:bg-gray-800 transition"
      >
        Save Profile
      </button>
    </div>
  );
}
