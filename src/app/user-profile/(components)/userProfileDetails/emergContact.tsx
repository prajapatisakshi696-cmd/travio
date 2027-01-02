import { userData } from "@/app/user-profile/(components)/data/userData";
import { TiUser, TiMail, TiDevicePhone } from "react-icons/ti";
import { MdOutlineFamilyRestroom } from "react-icons/md";
import { useEffect, useState } from "react";


type EmergencyContact = {
  name: string;
  relation: string;
  email: string;
  phone: string;
};


const EmergContact = () => {
  
    // ✅ SINGLE source of state
    const [emergContact, setemergContact] = useState<EmergencyContact>(userData.EmergencyContact);
  
    // ✅ Merge localStorage over default (Meloni Yadav)
  useEffect(() => {
      const saved = localStorage.getItem("EmergencyContact");
      if (saved) {
        const parsed = JSON.parse(saved);
        // eslint-disable-next-line react-hooks/set-state-in-effect -- hydrate emergency contact from browser storage.
        setemergContact({
          ...userData.EmergencyContact,   // 👈 default (Meloni Yadav)
          ...parsed,     // 👈 edited values override
        });
      }
    }, []);
  
  return (
    <section className="w-[98%] mx-auto my-6">
      <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
        
        {/* HEADER */}
        <h2 className="text-xl font-semibold text-gray-900 mb-6">
          Emergency Contact
        </h2>

        {/* CONTACT GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* NAME */}
          <div className="flex items-center gap-4">
            <TiUser className="text-xl text-gray-400" />
            <div>
              <p className="text-sm text-gray-500">Name</p>
              <p className="font-medium text-gray-900">
                {emergContact.name}
              </p>
            </div>
          </div>

          {/* RELATION */}
          <div className="flex items-center gap-4">
            <MdOutlineFamilyRestroom className="text-xl text-gray-400" />
            <div>
              <p className="text-sm text-gray-500">Relation</p>
              <p className="font-medium text-gray-900">
                {emergContact.relation}
              </p>
            </div>
          </div>

          {/* EMAIL */}
          <div className="flex items-center gap-4">
            <TiMail className="text-xl text-gray-400" />
            <div>
              <p className="text-sm text-gray-500">Email</p>
              <p className="font-medium text-gray-900 break-all">
                {emergContact.email}
              </p>
            </div>
          </div>

          {/* PHONE */}
          <div className="flex items-center gap-4">
            <TiDevicePhone className="text-xl text-gray-400" />
            <div>
              <p className="text-sm text-gray-500">Phone</p>
              <p className="font-medium text-gray-900">
                {emergContact.phone}
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default EmergContact;
