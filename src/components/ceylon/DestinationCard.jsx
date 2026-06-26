import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function DestinationCard({ destination, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
    >
      <Link
        to={`/destinations/${destination.slug}`}
        className="group relative block overflow-hidden aspect-[3/4] sm:aspect-[4/5] min-h-[240px] sm:min-h-[320px] bg-[#0A0A0B] sm:bg-transparent"
      >
        {/* Image */}
        <div className="absolute inset-0 sm:inset-0 p-[5px] sm:p-0 box-border">
          <img
            src={destination.image}
            alt={destination.name}
            className="w-full h-full object-cover sm:transition-transform sm:duration-[2000ms] sm:group-hover:scale-[1.03]"
            loading="lazy"
          />
        </div>

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0B] via-[#0A0A0B]/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-700" />

        {/* Content */}
        <div className="absolute bottom-0 left-0 right-0 p-2.5 sm:p-4 md:p-6">
          <p className="text-[7px] sm:text-[8px] md:text-[10px] text-gold tracking-wide sm:tracking-ultra-wide uppercase font-semibold mb-1 sm:mb-2">
            {destination.region}
          </p>
          <h3 className="font-display text-sm sm:text-base md:text-2xl lg:text-3xl font-light text-foreground mb-0.5 sm:mb-1 leading-tight">
            {destination.name}
          </h3>
          <p className="text-[8px] sm:text-[9px] md:text-xs text-foreground/60 font-body italic line-clamp-2 leading-relaxed">
            {destination.tagline}
          </p>

          {/* Explore button */}
          <div className="mt-2 sm:mt-3 md:mt-4 flex items-center gap-1.5 sm:gap-2 text-[8px] sm:text-[9px] md:text-xs text-gold font-semibold tracking-wide uppercase opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
            <span>Explore</span>
            <ArrowUpRight size={8} className="sm:w-3 sm:h-3" />
          </div>
        </div>

        {/* Gold line */}
        <div className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#D4AF37] group-hover:w-full transition-all duration-700" />
      </Link>
    </motion.div>
  );
}