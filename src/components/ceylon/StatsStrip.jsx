import React from "react";
import { motion } from "framer-motion";

const STATS = [
  { value: "500+", label: "Luxury Journeys" },
  { value: "35+", label: "Countries Served" },
  { value: "18", label: "Iconic Destinations" },
  { value: "98%", label: "Guest Satisfaction" },
];

export default function StatsStrip() {
  return (
    <section className="py-14 px-6 lg:px-10 bg-[#0F2747] relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px golden-thread opacity-40" />
      <div className="absolute bottom-0 left-0 right-0 h-px golden-thread opacity-40" />

      <div className="max-w-5xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8">
        {STATS.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            className="text-center"
          >
            <p className="font-display text-4xl lg:text-5xl font-light text-[#D4AF37] mb-2">
              {s.value}
            </p>
            <p className="text-xs text-[#C0C0C0] tracking-[0.2em] uppercase font-semibold">
              {s.label}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}