import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Send, Loader2, CheckCircle } from "lucide-react";
import { base44 } from "@/api/base44Client";
import WhatsAppIcon from "@/components/ceylon/WhatsAppIcon";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    try {
      await base44.integrations.Core.SendEmail({
        to: "contact.celixa@gmail.com",
        subject: `Contact Form: ${form.name}`,
        from_name: "CELIXA Ceylon Website",
        body: `Contact form message:\n\nName: ${form.name}\nEmail: ${form.email}\nMessage: ${form.message}`,
      });
      setSent(true);
    } catch {
      // silently handle
    } finally {
      setSending(false);
    }
  };

  const CONTACTS = [
    { icon: WhatsAppIcon, label: "WhatsApp", value: "+94 76 717 5566", href: "https://wa.me/94767175566", primary: true },
    { icon: Phone, label: "Phone", value: "+94 76 717 5566", href: "tel:+94767175566" },
    { icon: Mail, label: "Email", value: "contact.celixa@gmail.com", href: "mailto:contact.celixa@gmail.com" },
    { icon: MapPin, label: "Location", value: "Sri Lanka", href: null },
  ];

  const SOCIALS = [
    { label: "Facebook", value: "CELIXA Travels", href: "https://www.facebook.com/CELIXATravels" },
    { label: "Instagram", value: "@celixatravels", href: "https://www.instagram.com/celixatravels" },
  ];

  return (
    <div className="min-h-screen bg-[#0A0A0B]">
      {/* Hero */}
      <section className="pt-32 pb-16 px-6 lg:px-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-xs font-semibold tracking-ultra-wide uppercase text-gold mb-4">
            Get in Touch
          </p>
          <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-light text-foreground">
            Contact <span className="italic text-gold">Us</span>
          </h1>
          <p className="mt-4 text-sm text-muted-foreground max-w-lg mx-auto">
            We would love to hear from you. Reach out and let us plan your perfect Sri Lanka journey.
          </p>
          <div className="w-16 h-px bg-[#D4AF37] mx-auto mt-6" />
        </motion.div>
      </section>

      <section className="px-6 lg:px-10 pb-24">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h2 className="font-display text-2xl font-light text-foreground mb-8">
              Reach <span className="italic text-gold">Out</span>
            </h2>

            <div className="space-y-6 mb-10">
              {CONTACTS.map((c) => {
                const inner = (
                  <>
                    <c.icon size={c.primary ? 20 : 18} className="text-[#D4AF37] flex-shrink-0 group-hover:scale-110 transition-transform duration-300" />
                    <p className={`text-sm ${c.primary ? "text-[#C0C0C0]" : "text-foreground"} group-hover:text-[#D4AF37] transition-colors`}>{c.value}</p>
                  </>
                );
                const baseClass = `flex items-center gap-4 p-5 border transition-all duration-500 group ${c.primary ? "border-[#D4AF37]/30 hover:border-[#D4AF37]/60 bg-[#0B0B0B] hover:shadow-[0_0_25px_rgba(212,175,55,0.12)]" : "border-[#D4AF37]/10 hover:border-[#D4AF37]/40 bg-[#0F172A]/30"}`;
                return c.href ? (
                  <a
                    key={c.label}
                    href={c.href}
                    target={c.href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className={baseClass}
                  >
                    {inner}
                  </a>
                ) : (
                  <div key={c.label} className={baseClass}>
                    {inner}
                  </div>
                );
              })}
            </div>

            <h3 className="text-xs text-gold tracking-ultra-wide uppercase font-semibold mb-4">Follow Us</h3>
            <div className="space-y-3">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm text-muted-foreground hover:text-gold transition-colors"
                >
                  <span className="w-2 h-2 bg-[#D4AF37] flex-shrink-0" />
                  {s.label} — {s.value}
                </a>
              ))}
            </div>

            {/* Map */}
            <div className="mt-10 aspect-video border border-[#D4AF37]/10 overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4047791.7750146855!2d78.40816975!3d7.8731!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae2593cf65a1e9d%3A0xe13da4b400e2d38c!2sSri%20Lanka!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) saturate(0.3)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Sri Lanka Map"
              />
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <h2 className="font-display text-2xl font-light text-foreground mb-8">
              Send a <span className="italic text-gold">Message</span>
            </h2>

            {sent ? (
              <div className="p-12 border border-[#D4AF37]/10 bg-[#0F172A]/40 text-center">
                <CheckCircle size={36} className="text-gold mx-auto mb-4" />
                <h3 className="font-display text-xl text-foreground mb-2">Message Sent</h3>
                <p className="text-sm text-muted-foreground">We will get back to you shortly.</p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="p-8 border border-[#D4AF37]/15 bg-[#0F172A]/40 backdrop-blur-xl space-y-6"
              >
                <div>
                  <label className="block text-[10px] text-silver tracking-luxury uppercase font-semibold mb-2">Your Name *</label>
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full bg-[#0A0A0B]/60 border border-[#D4AF37]/15 text-foreground text-sm px-4 py-3 focus:border-[#D4AF37] focus:outline-none transition-colors placeholder:text-muted-foreground/50"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-silver tracking-luxury uppercase font-semibold mb-2">Email *</label>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full bg-[#0A0A0B]/60 border border-[#D4AF37]/15 text-foreground text-sm px-4 py-3 focus:border-[#D4AF37] focus:outline-none transition-colors placeholder:text-muted-foreground/50"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-silver tracking-luxury uppercase font-semibold mb-2">Message *</label>
                  <textarea
                    required
                    rows={6}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full bg-[#0A0A0B]/60 border border-[#D4AF37]/15 text-foreground text-sm px-4 py-3 focus:border-[#D4AF37] focus:outline-none transition-colors resize-none placeholder:text-muted-foreground/50"
                    placeholder="How can we help you?"
                  />
                </div>
                <button
                  type="submit"
                  disabled={sending}
                  className="w-full flex items-center justify-center gap-2 px-8 py-4 bg-[#D4AF37] text-[#0A0A0B] text-xs font-bold tracking-ultra-wide uppercase hover:bg-[#c9a032] transition-all duration-500 disabled:opacity-50"
                >
                  {sending ? <Loader2 size={14} className="animate-spin" /> : <Send size={14} />}
                  {sending ? "Sending..." : "Send Message"}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </section>
    </div>
  );
}