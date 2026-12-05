"use client";

import { useRouter } from "next/navigation";
import EditProfileForm from "@/app/user-profile/(components)/editProfile/EditProfileForm";

export default function EditProfilePage() {
  const router = useRouter();

  return (
    <div className="max-w-5xl mx-auto py-10 space-y-6">
      <EditProfileForm />
    </div>
  );
}
