import React from "react";
import { motion } from "framer-motion";
import { Award, Heart, Compass, Users } from "lucide-react";
import StatsStrip from "@/components/ceylon/StatsStrip";
import BottomCTA from "@/components/ceylon/BottomCTA";

const LOGO = "https://media.base44.com/images/public/6a381b6a67aff0daf2d8d29e/244956881_Celixa1.png";
const HERO_IMAGE = "https://media.base44.com/images/public/6a381b6a67aff0daf2d8d29e/103cc2e0c_generated_d85b6947.png";
const STORY_IMAGE = "https://media.base44.com/images/public/6a381b6a67aff0daf2d8d29e/90b752443_generated_84630b60.png";

const VALUES = [
  { icon: Award, title: "Excellence", description: "We partner only with five-star properties and award-winning service providers across Sri Lanka." },
  { icon: Heart, title: "Authenticity", description: "Every journey connects you with the real Sri Lanka — its people, culture, and hidden treasures." },
  { icon: Compass, title: "Expertise", description: "Our specialist guides carry deep knowledge honed over decades of exploring the island." },
  { icon: Users, title: "Personalisation", description: "No two CELIXA journeys are alike. Every itinerary is crafted exclusively around you." },
];

export default function About() {
  return (
    <div className="min-h-screen bg-[#0B0B0B]">
      {/* Hero */}
      <section className="relative h-[65vh] overflow-hidden">
        <img src={HERO_IMAGE} alt="Sri Lanka" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B0B0B]/50 via-[#0B0B0B]/30 to-[#0B0B0B]" />
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-center px-6"
          >
            <img
              src={LOGO}
              alt="CELIXA Ceylon"
              className="h-20 w-20 md:h-24 md:w-24 mx-auto mb-6 object-contain drop-shadow-[0_0_20px_rgba(212,175,55,0.5)]"
            />
            <p className="text-xs tracking-[0.3em] uppercase text-[#D4AF37] mb-4 font-semibold">
              Our Story
            </p>
            <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-light text-foreground">
              The CELIXA <span className="italic text-[#D4AF37]">Philosophy</span>
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 lg:py-32 px-6 lg:px-10">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-xs tracking-[0.3em] uppercase text-[#D4AF37] mb-4 font-semibold">
              Founded on Passion
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-light text-foreground mb-6">
              A Journey Born from <span className="italic text-[#D4AF37]">Love</span> for Sri Lanka
            </h2>
            <div className="space-y-4 text-sm text-muted-foreground leading-relaxed">
              <p>
                CELIXA Ceylon was founded with a singular vision: to reveal the
                authentic soul of Sri Lanka through journeys of uncompromising luxury.
              </p>
              <p>
                Born from a deep passion for the island's extraordinary diversity — from
                misty highland tea plantations to ancient rock fortresses, from
                leopard-stalked jungles to palm-fringed beaches — we craft experiences that
                transcend the ordinary.
              </p>
              <p>
                Every itinerary is personally curated by our travel specialists, each with
                decades of experience and an intimate knowledge of Sri Lanka's most exclusive
                destinations, hidden gems, and finest accommodations.
              </p>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <img
              src={STORY_IMAGE}
              alt="Sri Lanka tea country"
              className="w-full aspect-[4/5] object-cover"
            />
            <div className="absolute -bottom-4 -left-4 w-24 h-24 border-l-2 border-b-2 border-[#D4AF37]" />
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 lg:py-32 px-6 lg:px-10 bg-[#0F2747]/30">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="text-xs tracking-[0.3em] uppercase text-[#D4AF37] mb-4 font-semibold">
              What Drives Us
            </p>
            <h2 className="font-display text-3xl md:text-5xl font-light text-foreground">
              Our Core <span className="italic text-[#D4AF37]">Values</span>
            </h2>
            <div className="w-16 h-px bg-[#D4AF37] mx-auto mt-6" />
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((val, i) => (
              <motion.div
                key={val.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group p-8 border border-[#D4AF37]/15 hover:border-[#D4AF37]/40 bg-[#0B0B0B]/50 transition-all duration-500 text-center"
              >
                <div className="w-14 h-14 border border-[#D4AF37]/30 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:border-[#D4AF37]/60 transition-all duration-500">
                  <val.icon size={22} className="text-[#D4AF37]" />
                </div>
                <h3 className="font-display text-lg font-light text-foreground mb-3">
                  {val.title}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {val.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <StatsStrip />
      <BottomCTA />
    </div>
  );
}