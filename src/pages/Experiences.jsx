import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Binoculars, Train, Waves, Landmark, Leaf, Anchor, Heart, Mountain, Sparkles, Users, Crown } from "lucide-react";
import { EXPERIENCES } from "@/lib/destinations-data";

const ICON_MAP = { Binoculars, Train, Waves, Landmark, Leaf, Anchor, Heart, Mountain, Sparkles, Users, Crown };

const EXPERIENCE_IMAGES = {
  "Wildlife Safaris": "https://media.base44.com/images/public/6a381b6a67aff0daf2d8d29e/52380a2fc_generated_b1f8e3a6.png",
  "Luxury Train Journeys": "https://media.base44.com/images/public/6a381b6a67aff0daf2d8d29e/6a03cc34e_generated_ed124f58.png",
  "Beach Escapes": "https://media.base44.com/images/public/6a381b6a67aff0daf2d8d29e/85d34acd5_generated_c41887f5.png",
  "Whale Watching": "https://media.base44.com/images/public/6a381b6a67aff0daf2d8d29e/e01d346f3_generated_c92328b2.png",
  "Ayurveda Retreats": "https://media.base44.com/images/public/6a381b6a67aff0daf2d8d29e/7572874c9_generated_7628834f.png",
  "Tea Plantation Experiences": "https://media.base44.com/images/public/6a381b6a67aff0daf2d8d29e/425be655e_generated_b1b938b7.png",
};

export default function Experiences() {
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
            Extraordinary Experiences
          </p>
          <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-light text-foreground">
            Beyond the <span className="italic text-gold">Ordinary</span>
          </h1>
          <p className="mt-4 text-sm text-muted-foreground max-w-xl mx-auto">
            Sri Lanka offers a tapestry of experiences that stir the soul — from wild leopard encounters to ancient healing traditions.
          </p>
          <div className="w-16 h-px bg-[#D4AF37] mx-auto mt-6" />
        </motion.div>
      </section>

      {/* Featured Experiences with Images */}
      <section className="px-6 lg:px-10 pb-16">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Object.entries(EXPERIENCE_IMAGES).map(([name, img], i) => {
            const exp = EXPERIENCES.find((e) => e.name === name);
            const Icon = exp ? ICON_MAP[exp.icon] : Sparkles;
            return (
              <motion.div
                key={name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.1 }}
                className="group relative overflow-hidden aspect-[4/3]"
              >
                <img
                  src={img}
                  alt={name}
                  className="w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-[1.03]"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0B] via-[#0A0A0B]/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <Icon size={20} className="text-gold mb-3" />
                  <h3 className="font-display text-xl font-light text-foreground mb-1">{name}</h3>
                  <p className="text-xs text-foreground/60">{exp?.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* All Experiences Grid */}
      <section className="px-6 lg:px-10 pb-24">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-display text-2xl font-light text-foreground mb-8 text-center">
            All <span className="italic text-gold">Experiences</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {EXPERIENCES.map((exp, i) => {
              const Icon = ICON_MAP[exp.icon] || Sparkles;
              return (
                <motion.div
                  key={exp.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="p-6 border border-[#D4AF37]/10 hover:border-[#D4AF37]/40 bg-[#0F172A]/30 transition-all duration-500"
                >
                  <Icon size={24} className="text-gold mb-4" />
                  <h3 className="font-display text-lg font-light text-foreground mb-2">{exp.name}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{exp.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 lg:px-10 pb-24 text-center">
        <Link
          to="/inquiry"
          className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#D4AF37] text-[#0A0A0B] text-xs font-bold tracking-ultra-wide uppercase hover:bg-[#c9a032] transition-all duration-500"
        >
          Plan Your Experience
          <ArrowRight size={14} />
        </Link>
      </section>
    </div>
  );
}