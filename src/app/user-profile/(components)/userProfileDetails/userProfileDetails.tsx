import React from 'react'
import '@/app/user-profile/(components)/styles/styles.css'
import ContactInfo from '@/app/user-profile/(components)/userProfileDetails/contactInfo'
import TravelPref from '@/app/user-profile/(components)/userProfileDetails/travelPref';
import PersonalInfo from '@/app/user-profile/(components)/userProfileDetails/personalInfo';
import Social from '@/app/user-profile/(components)/userProfileDetails/social';
import EmergencyContact from '@/app/user-profile/(components)/userProfileDetails/emergContact';

const userProfileDetails = () => {
  return (
    <div>
       <div className="my-10">


            

            <PersonalInfo />
            <TravelPref />
            <ContactInfo />
            <Social />
            <EmergencyContact />
        </div>
    </div>
  )
}

export default userProfileDetails
