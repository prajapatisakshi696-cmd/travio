"use client";

import { useState } from "react";

export default function AgencyContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent!");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-slate-200 p-6 max-w-xl mx-auto"
    >
      {/* HEADER */}
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-slate-900 text-center">
          Get in touch !
        </h3>
        <p className="text-sm text-slate-600 mt-1 text-center">
          Send us a message and we’ll get back to you shortly.
        </p>
      </div>

      {/* INPUTS */}
      <div className="space-y-4">
        <input
          type="text"
          placeholder="Your name"
          required
          className="w-full border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#173F4B]"
          value={form.name}
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
        />

        <input
          type="email"
          placeholder="Your email"
          required
          className="w-full border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#173F4B]"
          value={form.email}
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
        />

        <textarea
          rows={3}
          placeholder="Your message"
          required
          className="w-full border border-slate-300 px-3 py-2 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-[#173F4B]"
          value={form.message}
          onChange={(e) =>
            setForm({ ...form, message: e.target.value })
          }
        />
      </div>

      {/* BUTTON */}
      <div className="mt-5 text-right">
        <button
          type="submit"
          className="bg-[#173F4B] px-5 py-2 text-sm font-medium text-white hover:bg-[#12323E]"
        >
          Send
        </button>
      </div>
    </form>
  );
}
