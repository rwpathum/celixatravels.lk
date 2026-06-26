import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { DESTINATIONS } from "@/lib/destinations-data";

export default function RelatedDestinations({ currentSlug, region }) {
  const sameRegion = DESTINATIONS.filter(
    (d) => d.slug !== currentSlug && d.region === region
  );
  const others = DESTINATIONS.filter(
    (d) => d.slug !== currentSlug && d.region !== region
  );
  const related = [...sameRegion, ...others].slice(0, 3);

  return (
    <section className="py-16 lg:py-24 px-6 lg:px-10 bg-[#0B0B0B] border-t border-[#D4AF37]/10">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <p className="text-xs tracking-[0.3em] uppercase text-[#D4AF37] mb-2 font-semibold">
            Continue Your Journey
          </p>
          <h2 className="font-display text-2xl md:text-4xl font-light text-foreground">
            Related <span className="italic text-[#D4AF37]">Destinations</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {related.map((dest, i) => (
            <motion.div
              key={dest.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Link
                to={`/destinations/${dest.slug}`}
                className="group relative block overflow-hidden aspect-[4/5]"
              >
                <img
                  src={dest.image}
                  alt={dest.name}
                  className="w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-[#0B0B0B]/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="text-[10px] tracking-[0.2em] uppercase text-[#D4AF37] mb-1">
                    {dest.region}
                  </p>
                  <h3 className="font-display text-xl font-light text-foreground">
                    {dest.name}
                  </h3>
                  <div className="mt-2 flex items-center gap-1 text-[#D4AF37] text-xs opacity-0 group-hover:opacity-100 transition-all duration-500">
                    Explore <ArrowUpRight size={12} />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}