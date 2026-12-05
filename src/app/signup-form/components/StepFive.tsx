"use client";
 
import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { AiOutlineCheckCircle } from "react-icons/ai";
import { UserData } from "../type/type";
 
/* Confetti component for celebration effect */
const Confetti = () => {
  const confetti = useMemo(() => {
    return Array.from({ length: 50 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 0.3,
      duration: 2 + Math.random() * 1,
      color: [
        "bg-red-400",
        "bg-yellow-400",
        "bg-blue-400",
        "bg-green-400",
        "bg-pink-400",
      ][Math.floor(Math.random() * 5)],
    }));
  }, []);
 
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden">
      <style>{`
        @keyframes confettiFall {
          to {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
          }
        }
        .confetti-piece {
          animation: confettiFall linear forwards;
        }
      `}</style>
      {confetti.map((piece) => (
        <div
          key={piece.id}
          className={`confetti-piece absolute h-2 w-2 ${piece.color}`}
          style={{
            left: `${piece.left}%`,
            top: "-10px",
            animationDelay: `${piece.delay}s`,
            animationDuration: `${piece.duration}s`,
          }}
        />
      ))}
    </div>
  );
};
 
interface StepFiveProps {
  userData: UserData;
  onComplete?: () => void;
}
 
export default function StepFive({ userData, onComplete }: StepFiveProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const router = useRouter();
 
  const handleCreateAccount = async () => {
    setIsLoading(true);
    setSubmitError("");
    try {
      const response = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: userData.name, email: userData.email, password: userData.password }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Account creation failed.");
      onComplete?.();
      router.push("/landing");
      router.refresh();
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : "Account creation failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };
 
  return (
    <>
      <Confetti />
 
      {/* Success Icon */}
      <div className="mb-6 flex justify-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
          <AiOutlineCheckCircle className="text-4xl text-green-600" />
        </div>
      </div>
 
      <h1 className="mb-2 text-center text-3xl font-bold text-gray-800">
        Complete your registration
      </h1>
      <p className="mb-8 text-center text-gray-600">
        Create your Travio account to start planning and sharing trips.
      </p>
 
      {submitError && (
        <p className="mb-4 text-center text-sm font-medium text-red-500">
          {submitError}
        </p>
      )}
 
      {/* Confirmation Details */}
      <div className="mb-8 rounded-lg border border-blue-200 bg-blue-50 p-4 text-left">
        <p className="mb-2 text-sm font-semibold text-gray-700">What&apos;s Next?</p>
        <ul className="space-y-2 text-sm text-gray-600">
          <li className="flex items-start gap-2">
            <span className="mt-0.5 font-bold text-green-600">âœ“</span>
            <span>Complete your profile</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="mt-0.5 font-bold text-green-600">âœ“</span>
            <span>Explore travel recommendations</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="mt-0.5 font-bold text-green-600">âœ“</span>
            <span>Connect with fellow travelers</span>
          </li>
        </ul>
      </div>
 
      {/* Profile summary (debug) */}
      <div className="mb-8 rounded-lg border border-gray-200 bg-[#EAF5F3] p-4 text-left">
        <p className="mb-2 text-xs font-semibold text-gray-600">Profile Summary:</p>
        <p className="text-xs text-gray-500">Name: {userData.name}</p>
        <p className="text-xs text-gray-500">Email: {userData.email}</p>
        <p className="text-xs text-gray-500">
          Travel Styles: {userData.travelStyle?.join(", ") || "None"}
        </p>
      </div>
 
      <button
        onClick={handleCreateAccount}
        disabled={isLoading}
        className="w-full rounded-lg bg-[#173F4B] py-3 text-sm font-semibold text-white transition hover:bg-[#12323E] disabled:opacity-60"
      >
        {isLoading ? "Creating account..." : "Create Account"}
      </button>
    </>
  );
}

