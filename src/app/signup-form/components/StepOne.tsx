"use client";
import { useState } from "react";
import Link from "next/link";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { StepProps } from "../type/type";
 
const MIN_PASSWORD_LENGTH = 8;
 
export default function StepOne({ userData, onNext }: StepProps) {
  /* Toggle password visibility */
  const [showPassword, setShowPassword] = useState(false);
 
  /* Form states */
  const [name, setName] = useState(userData.name || "");
  const [email, setEmail] = useState(userData.email || "");
  const [password, setPassword] = useState(userData.password || "");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
 
  /* Submit handler - validate and process signup */
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
 
    if (!name.trim()) {
      setErrorMessage("Name is required");
      return;
    }
 
    if (!email.trim()) {
      setErrorMessage("Email is required");
      return;
    }
 
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setErrorMessage("Please enter a valid email address");
      return;
    }
 
    if (!password) {
      setErrorMessage("Password is required");
      return;
    }
 
    if (password.length < MIN_PASSWORD_LENGTH) {
      setErrorMessage(`Password must be at least ${MIN_PASSWORD_LENGTH} characters long`);
      return;
    }
 
    if (!confirmPassword) {
      setErrorMessage("Please confirm your password");
      return;
    }
 
    if (password !== confirmPassword) {
      setErrorMessage("Password & Confirm Password do not match!");
      return;
    }
 
    setErrorMessage("");
    onNext({ name, email, password });
  };
 
  return (
    <>
      <h2 className="mb-6 text-center text-2xl font-bold text-[#173F4B]">
        Sign Up
      </h2>
 
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Name */}
        <div>
          <label className="mb-1.5 block text-sm font-medium text-gray-700">
            Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            placeholder="Enter your full name"
            className="w-full rounded-lg border border-gray-300 p-3 text-sm outline-none transition focus:border-[#173F4B] focus:ring-1 focus:ring-[#173F4B]"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
 
        {/* Email */}
        <div>
          <label className="mb-1.5 block text-sm font-medium text-gray-700">
            Email <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full rounded-lg border border-gray-300 p-3 text-sm outline-none transition focus:border-[#173F4B] focus:ring-1 focus:ring-[#173F4B]"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
 
        {/* Password */}
        <div>
          <label className="mb-1.5 block text-sm font-medium text-gray-700">
            Password <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              className="w-full rounded-lg border border-gray-300 p-3 pr-11 text-sm outline-none transition focus:border-[#173F4B] focus:ring-1 focus:ring-[#173F4B]"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={MIN_PASSWORD_LENGTH}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-lg text-gray-500 transition hover:text-[#173F4B]"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <AiOutlineEyeInvisible /> : <AiOutlineEye />}
            </button>
          </div>
        </div>
 
        {/* Confirm Password */}
        <div>
          <label className="mb-1.5 block text-sm font-medium text-gray-700">
            Confirm Password <span className="text-red-500">*</span>
          </label>
          <input
            type="password"
            placeholder="Re-enter your password"
            className="w-full rounded-lg border border-gray-300 p-3 text-sm outline-none transition focus:border-[#173F4B] focus:ring-1 focus:ring-[#173F4B]"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />
        </div>
 
        {/* Error */}
        {errorMessage && (
          <p className="text-xs font-medium text-red-500">{errorMessage}</p>
        )}
 
        {/* Submit */}
        <button
          type="submit"
          className="w-full rounded-lg bg-[#173F4B] py-3 text-sm font-semibold text-white transition hover:bg-[#12323E]"
        >
          Continue
        </button>
      </form>
 
      {/* Already have account */}
      <p className="mt-4 text-center text-sm text-gray-600">
        Already have an account?{" "}
        <Link href="/login-password" className="font-medium text-[#173F4B] hover:underline">
          Login
        </Link>
      </p>
    </>
  );
}
