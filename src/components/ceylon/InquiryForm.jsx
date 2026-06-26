import React, { useState } from "react";
import { motion } from "framer-motion";
import { base44 } from "@/api/base44Client";
import { Loader2, Check, Send } from "lucide-react";

export default function InquiryForm({ destination }) {
  const [form, setForm] = useState({
    full_name: "",
    email: "",
    whatsapp: "",
    travel_dates: "",
    adults: "2",
    children: "0",
    message: "",
    destination: destination || "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const payload = {
        ...form,
        adults: Number(form.adults),
        children: Number(form.children),
        source: "Destination Page",
      };
      await base44.entities.Inquiry.create(payload);

      await base44.integrations.Core.SendEmail({
        to: form.email,
        subject: `Your CELIXA Ceylon Inquiry — ${destination || "Sri Lanka"}`,
        body: `Dear ${form.full_name},\n\nThank you for your interest in ${destination || "Sri Lanka"} with CELIXA Ceylon.\n\nWe have received your inquiry and our travel specialists will craft a personalised itinerary for you within 24 hours.\n\nWarm regards,\nThe CELIXA Ceylon Team`,
      });

      await base44.integrations.Core.SendEmail({
        to: "contact.celixa@gmail.com",
        subject: `New Destination Inquiry: ${destination || "Sri Lanka"}`,
        body: `New inquiry from destination page.\n\nDestination: ${destination || "General"}\nName: ${form.full_name}\nEmail: ${form.email}\nWhatsApp: ${form.whatsapp}\nTravel Dates: ${form.travel_dates}\nAdults: ${form.adults}\nChildren: ${form.children}\nMessage: ${form.message}`,
      });

      setSuccess(true);
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center py-12"
      >
        <div className="w-16 h-16 mx-auto mb-6 border border-[#D4AF37] rounded-full flex items-center justify-center">
          <Check size={28} className="text-[#D4AF37]" />
        </div>
        <h3 className="font-display text-2xl font-light text-foreground mb-3">
          Inquiry Received
        </h3>
        <p className="text-sm text-muted-foreground max-w-md mx-auto leading-relaxed">
          Thank you, {form.full_name}. Our travel specialists will craft your
          personalised {destination} journey within 24 hours.
        </p>
      </motion.div>
    );
  }

  const inputClass =
    "w-full bg-[#0B0B0B]/50 border border-[#D4AF37]/20 px-4 py-3 text-sm text-foreground placeholder:text-foreground/30 outline-none focus:border-[#D4AF37]/50 transition-colors";
  const labelClass =
    "text-[10px] tracking-[0.2em] uppercase text-[#D4AF37] font-semibold mb-2 block";

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-2xl mx-auto p-8 lg:p-10 border border-[#D4AF37]/15 bg-[#0F2747]/20 backdrop-blur-sm"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className={labelClass}>Full Name</label>
          <input
            name="full_name"
            value={form.full_name}
            onChange={handleChange}
            required
            placeholder="Your name"
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>Email</label>
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            required
            placeholder="you@example.com"
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>WhatsApp</label>
          <input
            name="whatsapp"
            value={form.whatsapp}
            onChange={handleChange}
            placeholder="+44 123 456 789"
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>Travel Dates</label>
          <input
            name="travel_dates"
            value={form.travel_dates}
            onChange={handleChange}
            placeholder="e.g. 15–22 March 2026"
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>Adults</label>
          <input
            name="adults"
            type="number"
            min="1"
            value={form.adults}
            onChange={handleChange}
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>Children</label>
          <input
            name="children"
            type="number"
            min="0"
            value={form.children}
            onChange={handleChange}
            className={inputClass}
          />
        </div>
      </div>
      <div className="mt-5">
        <label className={labelClass}>Message</label>
        <textarea
          name="message"
          value={form.message}
          onChange={handleChange}
          rows={3}
          placeholder="Tell us about your dream Sri Lanka experience..."
          className={inputClass}
        />
      </div>

      {error && (
        <p className="mt-4 text-xs text-red-400 text-center">{error}</p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="mt-6 w-full flex items-center justify-center gap-2 px-8 py-4 bg-[#D4AF37] text-[#0B0B0B] text-xs font-bold tracking-[0.2em] uppercase hover:bg-[#c9a032] transition-all duration-500 disabled:opacity-50"
      >
        {loading ? (
          <>
            <Loader2 size={14} className="animate-spin" />
            Sending...
          </>
        ) : (
          <>
            <Send size={14} />
            Plan My Journey
          </>
        )}
      </button>
    </form>
  );
}