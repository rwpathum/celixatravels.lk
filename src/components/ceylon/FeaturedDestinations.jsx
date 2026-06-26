import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { DESTINATIONS } from "@/lib/destinations-data";
import DestinationCard from "./DestinationCard";

export default function FeaturedDestinations() {
  const featured = DESTINATIONS.slice(0, 8);

  return (
    <section className="py-24 lg:py-32 px-6 lg:px-10 bg-[#0A0A0B]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-xs font-semibold tracking-ultra-wide uppercase text-gold mb-4">
            Curated Destinations
          </p>
          <h2 className="font-display text-3xl md:text-5xl lg:text-6xl font-light text-foreground">
            Chapters of <span className="italic text-gold">Ceylon</span>
          </h2>
          <div className="w-16 h-px bg-[#D4AF37] mx-auto mt-6" />
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {featured.map((dest, i) => (
            <DestinationCard key={dest.slug} destination={dest} index={i} />
          ))}
        </div>

        {/* View All */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-12"
        >
          <Link
            to="/destinations"
            className="inline-flex items-center gap-2 text-gold text-xs font-semibold tracking-ultra-wide uppercase hover:text-foreground transition-colors duration-300"
          >
            View All 18 Destinations
            <ArrowRight size={14} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}