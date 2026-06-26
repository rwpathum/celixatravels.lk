import React from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Clock, MapPin, CheckCircle } from "lucide-react";
import { PACKAGES } from "@/lib/destinations-data";

export default function PackageDetail() {
  const { slug } = useParams();
  const pkg = PACKAGES.find((p) => p.slug === slug);

  if (!pkg) {
    return (
      <div className="min-h-screen bg-[#0A0A0B] flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-display text-4xl text-foreground mb-4">Package Not Found</h1>
          <Link to="/packages" className="text-gold text-sm underline">View All Packages</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0A0A0B]">
      {/* Hero */}
      <section className="pt-32 pb-12 px-6 lg:px-10">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Link to="/packages" className="text-xs text-silver tracking-wide uppercase hover:text-gold transition-colors mb-6 inline-block">
              ← All Packages
            </Link>
            <p className="text-xs text-gold tracking-ultra-wide uppercase font-semibold mb-3">
              {pkg.category} · {pkg.duration}
            </p>
            <h1 className="font-display text-4xl md:text-6xl font-light text-foreground mb-3">
              {pkg.name}
            </h1>
            <p className="font-display text-xl text-foreground/60 italic mb-6">{pkg.tagline}</p>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-3xl">{pkg.description}</p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-6 lg:px-10 pb-24">
        {/* Price & Duration */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap gap-6 mb-16 pb-8 border-b border-[#D4AF37]/10"
        >
          <div className="p-5 border border-[#D4AF37]/20 bg-[#0F172A]/50 flex-1 min-w-[200px]">
            <p className="text-[10px] text-silver tracking-luxury uppercase font-semibold mb-1">Starting From</p>
            <p className="font-display text-2xl text-gold font-light">{pkg.priceLabel}</p>
          </div>
          <div className="p-5 border border-[#D4AF37]/20 bg-[#0F172A]/50 flex-1 min-w-[200px]">
            <p className="text-[10px] text-silver tracking-luxury uppercase font-semibold mb-1">Duration</p>
            <p className="font-display text-2xl text-foreground font-light flex items-center gap-2">
              <Clock size={18} className="text-gold" /> {pkg.duration}
            </p>
          </div>
        </motion.div>

        {/* Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="font-display text-2xl lg:text-3xl font-light text-foreground mb-8">
            Package <span className="italic text-gold">Highlights</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {pkg.highlights.map((h) => (
              <div key={h} className="flex items-center gap-3 p-4 border border-[#D4AF37]/10 bg-[#0F172A]/30">
                <CheckCircle size={14} className="text-gold flex-shrink-0" />
                <span className="text-sm text-foreground/80">{h}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Day-by-Day Itinerary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="font-display text-2xl lg:text-3xl font-light text-foreground mb-8">
            Day-by-Day <span className="italic text-gold">Itinerary</span>
          </h2>
          <div className="space-y-0">
            {pkg.itinerary.map((day, i) => (
              <motion.div
                key={day.day}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="relative pl-8 pb-8 border-l border-[#D4AF37]/20 last:pb-0"
              >
                {/* Dot */}
                <div className="absolute left-0 top-0 w-2 h-2 -translate-x-1 bg-[#D4AF37] rounded-full" />
                <div className="flex items-start gap-4">
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-3 mb-2">
                      <span className="text-[10px] text-gold tracking-ultra-wide uppercase font-bold">
                        Day {day.day}
                      </span>
                      <span className="flex items-center gap-1 text-[10px] text-silver tracking-wide">
                        <MapPin size={10} /> {day.location}
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-light text-foreground mb-2">{day.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{day.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center py-12 border-t border-[#D4AF37]/10"
        >
          <h3 className="font-display text-2xl lg:text-3xl font-light text-foreground mb-4">
            Interested in this <span className="italic text-gold">journey</span>?
          </h3>
          <p className="text-sm text-muted-foreground mb-8 max-w-md mx-auto">
            Our specialists will customize every detail to your preferences. Reach out today.
          </p>
          <Link
            to={`/inquiry?package=${encodeURIComponent(pkg.name)}`}
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#D4AF37] text-[#0A0A0B] text-xs font-bold tracking-ultra-wide uppercase hover:bg-[#c9a032] transition-all duration-500"
          >
            Inquire Now
            <ArrowRight size={14} />
          </Link>
        </motion.div>
      </div>
    </div>
  );
}