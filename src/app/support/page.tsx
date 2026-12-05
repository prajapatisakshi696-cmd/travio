import Link from "next/link";

const helpTopics = [
  {
    question: "How do I find a trip?",
    answer: "Open Explore Trips to browse trip listings and use the available filters to narrow your search.",
  },
  {
    question: "Where can I see my saved trip plans?",
    answer: "Open My Trips to view and manage your trip plans.",
  },
  {
    question: "I cannot sign in. What should I do?",
    answer: "Check your sign-in details first. Password and OTP sign-in need an authentication service to be configured for this app.",
  },
];

export default function SupportPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <p className="text-sm font-semibold uppercase tracking-widest text-[#173F4B]">Help center</p>
      <h1 className="mt-2 text-3xl font-bold text-gray-900">How can we help?</h1>
      <p className="mt-3 text-gray-600">Browse quick answers or go straight to the part of Travio you need.</p>

      <div className="mt-8 space-y-3">
        {helpTopics.map(({ question, answer }) => (
          <details key={question} className="group rounded-xl border border-gray-200 bg-white p-5">
            <summary className="cursor-pointer font-semibold text-[#173F4B]">{question}</summary>
            <p className="mt-3 text-sm leading-6 text-gray-600">{answer}</p>
          </details>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/explore" className="rounded-lg bg-[#173F4B] px-5 py-3 font-semibold text-white hover:bg-[#12323E]">Explore trips</Link>
        <Link href="/my-trips" className="rounded-lg border border-gray-300 px-5 py-3 font-semibold text-[#173F4B] hover:bg-[#EAF5F3]">Open My Trips</Link>
        <Link href="/login-password" className="rounded-lg border border-gray-300 px-5 py-3 font-semibold text-[#173F4B] hover:bg-[#EAF5F3]">Sign-in help</Link>
      </div>
    </main>
  );
}
