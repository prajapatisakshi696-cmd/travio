"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
 
export default function LoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [emailOrPhone, setEmailOrPhone] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
 
    if (!emailOrPhone.trim()) {
      setErrorMessage("Please enter your email or phone number");
      return;
    }
    if (!password) {
      setErrorMessage("Please enter your password");
      return;
    }
 
    setErrorMessage("");
    setIsLoading(true);
    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ emailOrPhone, password, rememberMe }),
      });
      const result = await response.json().catch(() => null);
      if (!result) throw new Error("Login service returned an invalid response. Check the deployment database configuration.");
      if (!response.ok) throw new Error(result.error || "Login failed. Please try again.");
      router.push("/landing");
      router.refresh();
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "Login failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };
 
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F5FBFA] px-4">
      <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-8 shadow-md">
        <h2 className="mb-6 text-center text-3xl font-bold text-[#173F4B]">
          Login
        </h2>
 
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700">
              Email
            </label>
            <input
              type="text"
              placeholder="Enter your email"
              value={emailOrPhone}
              onChange={(e) => setEmailOrPhone(e.target.value)}
              className="w-full rounded-lg border border-gray-300 p-3 text-sm outline-none transition focus:border-[#173F4B] focus:ring-1 focus:ring-[#173F4B]"
            />
          </div>
 
          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700">
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-lg border border-gray-300 p-3 pr-11 text-sm outline-none transition focus:border-[#173F4B] focus:ring-1 focus:ring-[#173F4B]"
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
 
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 text-gray-600">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="h-4 w-4 accent-[#173F4B]"
              />
              Remember me
            </label>
 
            <Link href="/forgot-password" className="text-[#173F4B] hover:underline">
              Forgot Password?
            </Link>
          </div>
 
          {errorMessage && (
            <p className="text-xs font-medium text-red-500">{errorMessage}</p>
          )}
 
          <button
            type="submit"
            disabled={isLoading}
            className="w-full rounded-lg bg-[#173F4B] py-3 text-sm font-semibold text-white transition hover:bg-[#12323E] disabled:opacity-60"
          >
            {isLoading ? "Logging in..." : "Login"}
          </button>
        </form>
 
        <div className="mt-3 text-center text-sm">
          <Link href="/login-otp" className="text-[#173F4B] hover:underline">
            Use OTP instead
          </Link>
        </div>
 
        <p className="mt-6 text-center text-sm text-gray-600">
          Don&apos;t have an account?{" "}
          <Link href="/signup-form" className="font-medium text-[#173F4B] hover:underline">
            Create Account
          </Link>
        </p>
      </div>
    </div>
  );
}
