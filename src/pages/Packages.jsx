import React from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Clock } from "lucide-react";
import { PACKAGES } from "@/lib/destinations-data";

const HERO_IMAGE = "https://media.base44.com/images/public/6a381b6a67aff0daf2d8d29e/b2381f2ea_generated_77e709ea.png";

export default function Packages() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);

  return (
    <div className="min-h-screen bg-[#0B0B0B]">
      {/* Cinematic Hero */}
      <section className="relative h-[55vh] overflow-hidden">
        <motion.div style={{ y }} className="absolute inset-0 scale-110">
          <img
            src={HERO_IMAGE}
            alt="Sri Lanka luxury tours"
            className="w-full h-full object-cover"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B0B0B]/60 via-[#0B0B0B]/40 to-[#0B0B0B]" />
        <div className="absolute inset-0 flex items-center justify-center text-center px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-xs font-semibold tracking-[0.3em] uppercase text-[#D4AF37] mb-4">
              Bespoke Tour Collections
            </p>
            <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-light text-foreground">
              Curated <span className="italic text-[#D4AF37]">Journeys</span>
            </h1>
            <p className="mt-4 text-sm text-foreground/60 max-w-xl mx-auto leading-relaxed">
              Every collection is designed by our travel specialists to deliver an
              unforgettable Sri Lanka experience.
            </p>
            <div className="w-16 h-px bg-[#D4AF37] mx-auto mt-6" />
          </motion.div>
        </div>
      </section>

      {/* Packages */}
      <section className="px-6 lg:px-10 py-20">
        <div className="max-w-5xl mx-auto space-y-6">
          {PACKAGES.map((pkg, i) => (
            <motion.div
              key={pkg.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
            >
              <Link
                to={`/packages/${pkg.slug}`}
                className="group block p-8 lg:p-10 border border-[#D4AF37]/10 hover:border-[#D4AF37]/40 bg-[#0F2747]/20 transition-all duration-500"
              >
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                  <div className="flex-1">
                    <p className="text-[10px] text-[#D4AF37] tracking-[0.2em] uppercase font-semibold mb-2">
                      {pkg.category}
                    </p>
                    <h2 className="font-display text-2xl lg:text-3xl font-light text-foreground mb-2">
                      {pkg.name}
                    </h2>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-4 line-clamp-2">
                      {pkg.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {pkg.highlights.slice(0, 3).map((h) => (
                        <span
                          key={h}
                          className="text-[10px] text-[#C0C0C0] tracking-wide px-3 py-1 border border-[#C0C0C0]/20"
                        >
                          {h}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col items-start lg:items-end gap-3 flex-shrink-0">
                    <div className="flex items-center gap-2 text-[#C0C0C0] text-xs">
                      <Clock size={12} />
                      <span>{pkg.duration}</span>
                    </div>
                    <p className="font-display text-xl text-[#D4AF37] font-light">
                      {pkg.priceLabel}
                    </p>
                    <span className="flex items-center gap-2 text-[#D4AF37] text-xs font-semibold tracking-wide uppercase opacity-0 group-hover:opacity-100 transition-opacity">
                      View Details <ArrowRight size={12} />
                    </span>
                  </div>
                </div>
                <div className="mt-6 w-0 h-px bg-[#D4AF37] group-hover:w-full transition-all duration-700" />
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}