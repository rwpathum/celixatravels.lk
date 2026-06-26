import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Clock, MapPin } from "lucide-react";
import { PACKAGES } from "@/lib/destinations-data";

export default function PackagesPreview() {
  const featured = PACKAGES.slice(0, 4);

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
            Luxury Tour Packages
          </p>
          <h2 className="font-display text-3xl md:text-5xl lg:text-6xl font-light text-foreground">
            Curated <span className="italic text-gold">Journeys</span>
          </h2>
          <div className="w-16 h-px bg-[#D4AF37] mx-auto mt-6" />
        </motion.div>

        {/* Package Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {featured.map((pkg, i) => (
            <motion.div
              key={pkg.slug}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.1 }}
            >
              <Link
                to={`/packages/${pkg.slug}`}
                className="group block p-8 border border-[#D4AF37]/10 hover:border-[#D4AF37]/40 bg-[#0F172A]/50 transition-all duration-500"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="text-[10px] text-gold tracking-ultra-wide uppercase font-semibold mb-1">
                      {pkg.category}
                    </p>
                    <h3 className="font-display text-xl lg:text-2xl font-light text-foreground">
                      {pkg.name}
                    </h3>
                  </div>
                  <ArrowRight
                    size={18}
                    className="text-gold opacity-0 group-hover:opacity-100 transition-opacity duration-500 mt-2"
                  />
                </div>

                <p className="text-sm text-muted-foreground leading-relaxed mb-6 line-clamp-2">
                  {pkg.tagline}
                </p>

                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2 text-silver text-xs">
                    <Clock size={12} />
                    <span>{pkg.duration}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gold text-sm font-display font-light">
                    {pkg.priceLabel}
                  </div>
                </div>

                {/* Gold line */}
                <div className="mt-6 w-0 h-px bg-[#D4AF37] group-hover:w-full transition-all duration-700" />
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link
            to="/packages"
            className="inline-flex items-center gap-2 px-8 py-3.5 border border-[#D4AF37] text-gold text-xs font-bold tracking-ultra-wide uppercase hover:bg-[#D4AF37] hover:text-[#0A0A0B] transition-all duration-500"
          >
            View All Packages
            <ArrowRight size={14} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}