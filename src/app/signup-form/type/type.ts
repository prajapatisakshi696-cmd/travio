/* Unified user data interface for all signup steps */
export interface UserData {
  name: string;
  email: string;
  password: string;
  profilePicture: File | null;
  gender: string;
  dob: string;
  country: string;
  languages: string[];
  bio: string;
  identityVerification: File | null;
  travelStyle: string[];
  interests: string[];
}

/* Props interface for step components */
export interface StepProps {
  userData: UserData;
  onNext: (updatedData: Partial<UserData>) => void;
}
