import React, { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle, Loader2 } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { DESTINATIONS } from "@/lib/destinations-data";

export default function Inquiry() {
  const urlParams = new URLSearchParams(window.location.search);
  const preDestination = urlParams.get("destination") || urlParams.get("package") || "";

  const [form, setForm] = useState({
    full_name: "",
    email: "",
    whatsapp: "",
    country: "",
    destination: preDestination,
    travel_dates: "",
    adults: 2,
    children: 0,
    message: "",
  });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSending(true);

    try {
      // Save inquiry
      await base44.entities.Inquiry.create({
        ...form,
        adults: Number(form.adults),
        children: Number(form.children),
        source: "Website",
      });

      // Send confirmation email to customer
      await base44.integrations.Core.SendEmail({
        to: form.email,
        subject: "Thank You for Contacting CELIXA Ceylon",
        from_name: "CELIXA Ceylon",
        body: `Dear ${form.full_name},\n\nThank you for contacting CELIXA Ceylon.\n\nWe have successfully received your inquiry and one of our travel specialists will contact you shortly.\n\nYour Journey. Our Passion.\n\nBest Regards,\nCELIXA Ceylon\n\nWhatsApp: +94 76 717 5566\nEmail: contact.celixa@gmail.com`,
      });

      // Send notification to admin
      await base44.integrations.Core.SendEmail({
        to: "contact.celixa@gmail.com",
        subject: `New Inquiry from ${form.full_name}`,
        from_name: "CELIXA Ceylon Website",
        body: `New inquiry received:\n\nName: ${form.full_name}\nEmail: ${form.email}\nWhatsApp: ${form.whatsapp}\nCountry: ${form.country}\nDestination: ${form.destination}\nTravel Dates: ${form.travel_dates}\nAdults: ${form.adults}\nChildren: ${form.children}\nMessage: ${form.message}`,
      });

      setSent(true);
    } catch (err) {
      setError("Something went wrong. Please try again or contact us directly.");
    } finally {
      setSending(false);
    }
  };

  if (sent) {
    return (
      <div className="min-h-screen bg-[#0A0A0B] flex items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-md"
        >
          <CheckCircle size={48} className="text-gold mx-auto mb-6" />
          <h2 className="font-display text-3xl font-light text-foreground mb-4">
            Thank <span className="italic text-gold">You</span>
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed mb-2">
            We have received your inquiry. A travel specialist will contact you shortly.
          </p>
          <p className="text-xs text-silver mt-4">Your Journey. Our Passion.</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0A0A0B]">
      <section className="pt-32 pb-24 px-6 lg:px-10">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <p className="text-xs font-semibold tracking-ultra-wide uppercase text-gold mb-4">
              Plan Your Journey
            </p>
            <h1 className="font-display text-4xl md:text-5xl font-light text-foreground">
              Let Us Craft Your <span className="italic text-gold">Dream</span>
            </h1>
            <p className="mt-4 text-sm text-muted-foreground max-w-lg mx-auto">
              Share your travel preferences and our specialists will design a bespoke Sri Lanka experience.
            </p>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            onSubmit={handleSubmit}
            className="p-8 lg:p-12 border border-[#D4AF37]/15 bg-[#0F172A]/40 backdrop-blur-xl space-y-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-[10px] text-silver tracking-luxury uppercase font-semibold mb-2">Full Name *</label>
                <input
                  name="full_name"
                  value={form.full_name}
                  onChange={handleChange}
                  required
                  className="w-full bg-[#0A0A0B]/60 border border-[#D4AF37]/15 text-foreground text-sm px-4 py-3 focus:border-[#D4AF37] focus:outline-none transition-colors placeholder:text-muted-foreground/50"
                  placeholder="Your full name"
                />
              </div>
              <div>
                <label className="block text-[10px] text-silver tracking-luxury uppercase font-semibold mb-2">Email *</label>
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  className="w-full bg-[#0A0A0B]/60 border border-[#D4AF37]/15 text-foreground text-sm px-4 py-3 focus:border-[#D4AF37] focus:outline-none transition-colors placeholder:text-muted-foreground/50"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label className="block text-[10px] text-silver tracking-luxury uppercase font-semibold mb-2">WhatsApp Number</label>
                <input
                  name="whatsapp"
                  value={form.whatsapp}
                  onChange={handleChange}
                  className="w-full bg-[#0A0A0B]/60 border border-[#D4AF37]/15 text-foreground text-sm px-4 py-3 focus:border-[#D4AF37] focus:outline-none transition-colors placeholder:text-muted-foreground/50"
                  placeholder="+1 234 567 8900"
                />
              </div>
              <div>
                <label className="block text-[10px] text-silver tracking-luxury uppercase font-semibold mb-2">Country</label>
                <input
                  name="country"
                  value={form.country}
                  onChange={handleChange}
                  className="w-full bg-[#0A0A0B]/60 border border-[#D4AF37]/15 text-foreground text-sm px-4 py-3 focus:border-[#D4AF37] focus:outline-none transition-colors placeholder:text-muted-foreground/50"
                  placeholder="Your country"
                />
              </div>
              <div>
                <label className="block text-[10px] text-silver tracking-luxury uppercase font-semibold mb-2">Destination / Package</label>
                <select
                  name="destination"
                  value={form.destination}
                  onChange={handleChange}
                  className="w-full bg-[#0A0A0B]/60 border border-[#D4AF37]/15 text-foreground text-sm px-4 py-3 focus:border-[#D4AF37] focus:outline-none transition-colors"
                >
                  <option value="">Select a destination</option>
                  {DESTINATIONS.map((d) => (
                    <option key={d.slug} value={d.name}>{d.name}</option>
                  ))}
                  <option disabled>──────────</option>
                  <option value="5 Days Sri Lanka Highlights">5 Days Highlights</option>
                  <option value="7 Days Cultural Journey">7 Days Cultural</option>
                  <option value="10 Days Luxury Escape">10 Days Luxury</option>
                  <option value="Honeymoon in Paradise">Honeymoon</option>
                  <option value="Wildlife Adventure Tour">Wildlife Adventure</option>
                  <option value="South Coast Beach Escape">Beach Escape</option>
                  <option value="Tea Country Experience">Tea Country</option>
                  <option value="Custom">Custom Journey</option>
                </select>
              </div>
              <div>
                <label className="block text-[10px] text-silver tracking-luxury uppercase font-semibold mb-2">Travel Dates</label>
                <input
                  name="travel_dates"
                  value={form.travel_dates}
                  onChange={handleChange}
                  className="w-full bg-[#0A0A0B]/60 border border-[#D4AF37]/15 text-foreground text-sm px-4 py-3 focus:border-[#D4AF37] focus:outline-none transition-colors placeholder:text-muted-foreground/50"
                  placeholder="e.g., March 15 - March 25, 2026"
                />
              </div>
              <div>
                <label className="block text-[10px] text-silver tracking-luxury uppercase font-semibold mb-2">Number of Adults</label>
                <input
                  name="adults"
                  type="number"
                  min="1"
                  value={form.adults}
                  onChange={handleChange}
                  className="w-full bg-[#0A0A0B]/60 border border-[#D4AF37]/15 text-foreground text-sm px-4 py-3 focus:border-[#D4AF37] focus:outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block text-[10px] text-silver tracking-luxury uppercase font-semibold mb-2">Number of Children</label>
                <input
                  name="children"
                  type="number"
                  min="0"
                  value={form.children}
                  onChange={handleChange}
                  className="w-full bg-[#0A0A0B]/60 border border-[#D4AF37]/15 text-foreground text-sm px-4 py-3 focus:border-[#D4AF37] focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] text-silver tracking-luxury uppercase font-semibold mb-2">Message</label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                rows={4}
                className="w-full bg-[#0A0A0B]/60 border border-[#D4AF37]/15 text-foreground text-sm px-4 py-3 focus:border-[#D4AF37] focus:outline-none transition-colors resize-none placeholder:text-muted-foreground/50"
                placeholder="Tell us about your dream journey..."
              />
            </div>

            {error && (
              <p className="text-destructive text-xs">{error}</p>
            )}

            <button
              type="submit"
              disabled={sending}
              className="w-full flex items-center justify-center gap-2 px-8 py-4 bg-[#D4AF37] text-[#0A0A0B] text-xs font-bold tracking-ultra-wide uppercase hover:bg-[#c9a032] transition-all duration-500 disabled:opacity-50"
            >
              {sending ? (
                <>
                  <Loader2 size={14} className="animate-spin" /> Sending...
                </>
              ) : (
                <>
                  <Send size={14} /> Submit Inquiry
                </>
              )}
            </button>
          </motion.form>
        </div>
      </section>
    </div>
  );
}