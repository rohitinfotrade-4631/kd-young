"use client";

import React, { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";

export function EnquiryForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("Table Booking / Party Enquiry");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!name.trim() || !phone.trim() || !message.trim()) {
      setError("Please fill in your name, phone, and message.");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, subject, message }),
      });
      if (!res.ok) {
        setError("Could not send enquiry. Please call us directly.");
      } else {
        setDone(true);
        setName("");
        setPhone("");
        setMessage("");
      }
    } catch {
      setError("Network error.");
    } finally {
      setLoading(false);
    }
  };

  if (done) {
    return (
      <div className="rounded-2xl bg-[#F5ECE0] p-8 text-center space-y-3 border border-[#E0A12E]/30">
        <CheckCircle2 className="mx-auto h-10 w-10 text-[#C86D2D]" />
        <h4 className="font-display text-2xl font-medium text-[#26221E]">
          Enquiry Received
        </h4>
        <p className="text-sm text-[#5E564F]">
          Thank you for reaching out to KD Young Cafe &amp; Restaurant. Our team
          will contact you shortly.
        </p>
        <button
          onClick={() => setDone(false)}
          className="text-xs font-semibold text-[#C86D2D] underline"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3.5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <input
          type="text"
          placeholder="Your Name *"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="rounded-full border border-[#E0A12E]/35 bg-[#FAF6F0] px-5 py-3 text-sm text-[#26221E] placeholder:text-[#5E564F]/65 focus:bg-white focus:border-[#C86D2D] focus:outline-none"
        />
        <input
          type="tel"
          placeholder="Phone Number *"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="rounded-full border border-[#E0A12E]/35 bg-[#FAF6F0] px-5 py-3 text-sm text-[#26221E] placeholder:text-[#5E564F]/65 focus:bg-white focus:border-[#C86D2D] focus:outline-none"
        />
      </div>
      <select
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
        className="w-full rounded-full border border-[#E0A12E]/35 bg-[#FAF6F0] px-5 py-3 text-sm text-[#26221E] focus:bg-white focus:border-[#C86D2D] focus:outline-none"
      >
        <option>Table Booking / Party Enquiry</option>
        <option>Custom Celebration Cake Order</option>
        <option>Catering / Bulk Order</option>
        <option>General Feedback</option>
      </select>
      <textarea
        rows={3}
        placeholder="Tell us about your visit, table size, or custom cake request *"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        className="w-full rounded-2xl border border-[#E0A12E]/35 bg-[#FAF6F0] px-5 py-3 text-sm text-[#26221E] placeholder:text-[#5E564F]/65 focus:bg-white focus:border-[#C86D2D] focus:outline-none"
      />
      {error && <p className="text-xs text-red-700">{error}</p>}
      <button
        type="submit"
        disabled={loading}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#26221E] py-3.5 text-sm font-semibold text-[#F5ECE0] shadow-sm hover:bg-[#C86D2D] transition disabled:opacity-60"
      >
        <Send className="h-4 w-4 text-[#E0A12E]" />
        {loading ? "Sending..." : "Send Enquiry"}
      </button>
    </form>
  );
}
