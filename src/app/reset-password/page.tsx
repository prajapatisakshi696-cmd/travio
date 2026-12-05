"use client";
import Link from "next/link";

export default function ResetPassword() {
  return (
    <div className="page-container">
      <div className="auth-card">
        <h2 className="page-title">Reset Password</h2>
        <p className="mb-6 text-sm text-gray-600">
          Password reset links are unavailable until email delivery is configured.
        </p>
        <Link href="/login-password" className="btn-primary inline-block">
          Back to Login
        </Link>
      </div>
    </div>
  );
}
