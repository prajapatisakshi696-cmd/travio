"use client";
import { useState } from "react";
import Link from "next/link";
import StepOne from "./components/StepOne";
import StepTwo from "./components/StepTwo";
import StepThree from "./components/StepThree";
import StepFour from "./components/StepFour";
import StepFive from "./components/StepFive";
import { UserData } from "./type/type";
 
export default function SignupForm() {
  /* Progress tracking */
  const totalSteps = 5;
  const [currentStep, setCurrentStep] = useState(1);
  const progressWidth = (currentStep / totalSteps) * 100;
 
  /* Unified form data store */
  const [userData, setUserData] = useState<UserData>({
    name: "",
    email: "",
    password: "",
    profilePicture: null,
    gender: "",
    dob: "",
    country: "",
    languages: [],
    bio: "",
    identityVerification: null,
    travelStyle: [],
    interests: [],
  });
 
  /* Handle next step with partial data updates */
  const handleNext = (stepNumber: number, data: Partial<UserData>) => {
    setUserData((prev) => ({ ...prev, ...data }));
    setCurrentStep(stepNumber + 1);
  };
 
  /* Handle back navigation */
  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };
 
  return (
    <div className="flex min-h-screen flex-col items-center bg-[#F5FBFA] px-4 py-8">
      {/* Progress header */}
      <div className="mb-8 flex w-full justify-center">
        <div className="flex w-full max-w-3xl items-center gap-6 px-2">
          {/* Back */}
          <div className="w-16 shrink-0">
            {currentStep > 1 && (
              <button
                onClick={handleBack}
                className="whitespace-nowrap text-sm font-medium text-[#173F4B] hover:underline"
              >
                ← Back
              </button>
            )}
            {currentStep === 1 && (
              <Link
                href="/login-password"
                className="whitespace-nowrap text-sm font-medium text-[#173F4B] hover:underline"
              >
                ← Back
              </Link>
            )}
          </div>
 
          {/* Progress bar */}
          <div className="flex-1">
            <div className="h-2 w-full overflow-hidden rounded-full bg-gray-200">
              <div
                className="h-full rounded-full bg-[#173F4B] transition-all duration-300"
                style={{ width: `${progressWidth}%` }}
              />
            </div>
            <p className="mt-2 text-center text-xs font-medium text-gray-500">
              Step {currentStep} of {totalSteps}
            </p>
          </div>
 
          {/* Skip (step 4 only) */}
          <div className="w-16 shrink-0 text-right">
            {currentStep === 4 && (
              <button
                onClick={() => setCurrentStep(5)}
                className="whitespace-nowrap text-sm font-medium text-[#173F4B] hover:underline"
              >
                Skip →
              </button>
            )}
          </div>
        </div>
      </div>
 
      {/* Form card */}
      <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-6 shadow-md sm:p-8">
        {currentStep === 1 && (
          <StepOne userData={userData} onNext={(data) => handleNext(1, data)} />
        )}
        {currentStep === 2 && (
          <StepTwo userData={userData} onNext={(data) => handleNext(2, data)} />
        )}
        {currentStep === 3 && (
          <StepThree userData={userData} onNext={(data) => handleNext(3, data)} />
        )}
        {currentStep === 4 && (
          <StepFour userData={userData} onNext={(data) => handleNext(4, data)} />
        )}
        {currentStep === 5 && (
          <StepFive userData={userData} onComplete={() => setCurrentStep(1)} />
        )}
      </div>
    </div>
  );
}
