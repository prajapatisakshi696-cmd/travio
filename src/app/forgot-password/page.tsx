"use client";
import Link from "next/link";
import { useState } from "react";

export default function ForgotPassword() {
  /* Form states */
  const [contact, setContact] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  /* Submit handler - validate and send reset link */
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    /* Clear previous messages */
    setError("");

    const trimmedContact = contact.trim();

    /* Validate input is not empty */
    if (!trimmedContact) {
      setError("Please enter your email or phone number");
      setLoading(false);
      return;
    }

    /* Validation regex patterns */
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[0-9]{10}$/;

    /* Validate email format */
    if (trimmedContact.includes("@") && !emailRegex.test(trimmedContact)) {
      setError("Please enter a valid email address");
      setLoading(false);
      return;
    }

    /* Validate phone format */
    if (!trimmedContact.includes("@") && !phoneRegex.test(trimmedContact)) {
      setError("Please enter a valid 10-digit phone number");
      setLoading(false);
      return;
    }

    setError("Password reset is unavailable until email delivery is configured.");
    setLoading(false);
  };

  return (
    <div className="page-container">
      {/* White Card */}
      <div className="auth-card">
        <h2 className="page-title">Forgot Password</h2>

        <form onSubmit={handleSubmit}>
          <label className="text-sm font-medium">Email or Phone</label>
          <input
            type="text"
            placeholder="Enter your registered email or phone number"
            className="w-full mt-1 mb-4 p-3 border focus:ring focus:ring-gray-300"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
          />

          {/*  Error Message */}
          {error && <p className="error-message mt-2">{error}</p>}

          {/* Button */}
          <button
            type="submit"
            disabled={loading}
            className="btn-primary mt-5"
          >
            {loading ? "Sending..." : "Reset Password"}
          </button>
        </form>

        {/* Back to login */}
        <p className="text-sm text-gray-600 mt-5 cursor-pointer text-center">
          <Link
            href="/login-password"
            className="text-primary font-medium hover:underline"
          >
            Back to Login
          </Link>
        </p>
      </div>
    </div>
  );
}

