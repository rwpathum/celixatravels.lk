import React, { useMemo } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { DESTINATIONS } from "@/lib/destinations-data";
import DestinationCard from "@/components/ceylon/DestinationCard";

const CATEGORY_ORDER = [
  "Heritage & Culture",
  "Wildlife & Safari",
  "Marine & Coastal",
  "Hill Country & Scenic",
  "Whale & Dolphin Watching",
  "Northern Sri Lanka",
];

const CATEGORY_DESCRIPTIONS = {
  "Heritage & Culture": "Ancient kingdoms, sacred temples, and colonial heritage spanning 2,500 years",
  "Wildlife & Safari": "Leopards, elephants, and extraordinary biodiversity in pristine national parks",
  "Marine & Coastal": "Golden beaches, hidden bays, and crystal-clear tropical waters",
  "Hill Country & Scenic": "Misty mountains, emerald tea plantations, and cool highland retreats",
  "Whale & Dolphin Watching": "Blue whales, spinner dolphins, and extraordinary marine encounters",
  "Northern Sri Lanka": "Vibrant Tamil culture, historic temples, and authentic northern heritage",
};

export default function Destinations() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);

  const grouped = useMemo(() => {
    const map = {};
    DESTINATIONS.forEach((d) => {
      if (!map[d.region]) map[d.region] = [];
      map[d.region].push(d);
    });
    return CATEGORY_ORDER.filter((cat) => map[cat]?.length).map((cat) => ({
      category: cat,
      destinations: map[cat].sort((a, b) => (a.order || 0) - (b.order || 0)),
    }));
  }, []);

  const totalCount = DESTINATIONS.length;

  return (
    <div className="min-h-screen bg-[#0B0B0B]">
      {/* Cinematic Hero */}
      <section className="relative h-[50vh] sm:h-[60vh] overflow-hidden">
        <motion.div style={{ y }} className="absolute inset-0 scale-110">
          <img
            src="https://media.base44.com/images/public/6a381b6a67aff0daf2d8d29e/2789edc16_generated_a355a985.png"
            alt="Sri Lanka destinations"
            className="w-full h-full object-cover"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B0B0B]/60 via-[#0B0B0B]/40 to-[#0B0B0B]" />
        <div className="absolute inset-0 flex items-center justify-center text-center px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="font-display text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-light text-foreground px-2">
              Discover <span className="italic text-[#D4AF37]">Ceylon</span>
            </h1>
            <p className="mt-3 sm:mt-4 text-xs sm:text-sm text-foreground/60 max-w-xl mx-auto leading-relaxed px-4">
              From misty mountains to golden beaches, ancient temples to wild
              jungles — every corner of Sri Lanka tells a story.
            </p>
            <div className="w-12 sm:w-16 h-px bg-[#D4AF37] mx-auto mt-4 sm:mt-6" />
          </motion.div>
        </div>
      </section>

      {/* Category sections */}
      <section className="px-4 sm:px-6 lg:px-10 py-8 sm:py-10 lg:py-12">
        <div className="max-w-7xl mx-auto">
          {grouped.map((group, gi) => (
            <div key={group.category} className={gi > 0 ? "mt-12 sm:mt-14 lg:mt-16" : ""}>
              {/* Category header */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6 }}
                className="mb-4 sm:mb-5 text-center"
              >
                <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light text-foreground px-2">
                  {group.category}
                </h2>
                <p className="mt-2 sm:mt-3 text-[10px] sm:text-xs md:text-sm text-foreground/50 max-w-lg mx-auto leading-relaxed px-4">
                  {CATEGORY_DESCRIPTIONS[group.category]}
                </p>
                <div className="w-10 sm:w-12 h-px bg-[#D4AF37] mx-auto mt-4 sm:mt-5" />
              </motion.div>

              {/* Destination cards */}
              <div className="grid grid-cols-2 gap-2 sm:gap-3 lg:gap-4">
                {group.destinations.map((dest, i) => (
                  <DestinationCard key={dest.slug} destination={dest} index={i} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}