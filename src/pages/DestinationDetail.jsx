import React, { useMemo } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { MapPin, Sun, Calendar, Sparkles } from "lucide-react";
import { DESTINATIONS } from "@/lib/destinations-data";
import FloatingBackButton from "@/components/ceylon/FloatingBackButton";

const DESTINATION_EXPERIENCES = {
  ella: [
    { name: "Tea Plantation Tours", description: "Walk through emerald estates and taste Ceylon's finest single-origin teas at heritage factories." },
    { name: "Luxury Train Journey", description: "Ride the iconic Kandy-Ella railway — widely regarded as the world's most scenic rail journey." },
    { name: "Highland Hiking", description: "Trek to Ella Rock and Little Adam's Peak for panoramic valley vistas." },
    { name: "Nine Arches Bridge", description: "Witness the colonial-era engineering marvel bathed in golden hour light." },
  ],
  sigiriya: [
    { name: "Rock Fortress Climb", description: "Ascend the ancient sky fortress at dawn for breathtaking summit views." },
    { name: "Village Safari", description: "Explore rural Sri Lanka by bullock cart and catamaran through paddy fields." },
    { name: "Elephant Gathering", description: "Witness Asia's largest elephant gathering at nearby Minneriya National Park." },
    { name: "Cave Temple Visit", description: "Explore 2,000-year-old painted caves at the UNESCO-listed Dambulla Temple." },
  ],
  kandy: [
    { name: "Temple of the Tooth", description: "Experience the sacred evening puja at Sri Lanka's holiest Buddhist site." },
    { name: "Botanical Gardens", description: "Wander the Royal Botanical Gardens — a 60-hectare tropical paradise." },
    { name: "Cultural Dance Show", description: "Witness traditional Kandyan dance and fire drum performances." },
    { name: "Scenic Train Journey", description: "Board the world's most beautiful rail journey from Kandy to Ella." },
  ],
  yala: [
    { name: "Leopard Safari", description: "Track the world's highest density of leopards with expert naturalist guides." },
    { name: "Elephant Encounters", description: "Observe majestic elephants in their natural habitat across the park." },
    { name: "Bird Watching", description: "Spot over 200 bird species across diverse habitats and lagoons." },
    { name: "Sithulpawwa Temple", description: "Visit the ancient rock temple hidden within the national park." },
  ],
  mirissa: [
    { name: "Blue Whale Watching", description: "Witness the largest animal on Earth in one of the world's premier habitats." },
    { name: "Coconut Tree Hill", description: "Capture the iconic palm-fringed peninsula at sunrise or sunset." },
    { name: "Surfing & Snorkeling", description: "Ride gentle waves or explore vibrant coral reefs off the coast." },
    { name: "Secret Beach", description: "Discover the hidden cove for tranquil, uncrowded swimming." },
  ],
  galle: [
    { name: "Fort Walking Tour", description: "Stroll the UNESCO ramparts and colonial-era streets at golden hour." },
    { name: "Boutique Shopping", description: "Browse art galleries and designer boutiques within the Fort walls." },
    { name: "Unawatuna Beach", description: "Relax on one of Asia's most celebrated golden sand beaches." },
    { name: "Peace Pagoda", description: "Visit the serene Japanese temple with sweeping ocean panoramas." },
  ],
  trincomalee: [
    { name: "Pigeon Island", description: "Snorkel with reef sharks and turtles at this protected marine park." },
    { name: "Whale Watching", description: "Spot blue and sperm whales in one of the world's finest natural harbors." },
    { name: "Koneswaram Temple", description: "Visit the cliff-top Hindu temple with breathtaking ocean views." },
    { name: "Nilaveli Beach", description: "Relax on pristine, uncrowded golden sands stretching to the horizon." },
  ],
  "ancient-kingdoms": [
    { name: "Sacred Bo Tree", description: "Visit Sri Maha Bodhi in Anuradhapura — the world's oldest living tree with a documented history, grown from a cutting of the Buddha's enlightenment tree." },
    { name: "Stupa Pilgrimage", description: "Explore the colossal white stupas of Ruwanweli Maha Seya and Jetavanaramaya — engineering marvels of the ancient world." },
    { name: "Gal Vihara Buddhas", description: "Stand before four colossal rock-carved Buddha statues in Polonnaruwa — the pinnacle of Sinhalese stone sculpture." },
    { name: "Mihintale Sunrise", description: "Climb the birthplace of Buddhism in Sri Lanka at dawn for panoramic views and ancient rock shrines." },
  ],
  jaffna: [
    { name: "Nallur Kandaswamy Temple", description: "Visit Sri Lanka's most spectacular Hindu temple, with its golden gopuram and centuries of devotion." },
    { name: "Nagadeepa Island", description: "Pilgrimage by boat to the sacred island temple in the Palk Strait, steeped in Buddhist and Hindu tradition." },
    { name: "Jaffna Fort", description: "Explore the imposing Dutch colonial fort — one of the best-preserved in Asia, overlooking the lagoon." },
    { name: "Casuarina Beach", description: "Relax on the unique casuarina-lined shores of Sri Lanka's tranquil northern coastline." },
  ],
  minneriya: [
    { name: "The Great Gathering", description: "Witness hundreds of wild elephants converging at the reservoir — Asia's largest elephant gathering." },
    { name: "Safari Photography", description: "Capture extraordinary wildlife moments with expert naturalist guidance and golden-hour light." },
    { name: "Bird Watching", description: "Spot over 160 bird species across the park's diverse wetland and forest habitats." },
    { name: "Reservoir Sunset", description: "Experience unforgettable sunsets over the ancient Minneriya reservoir as elephants bathe in the shallows." },
  ],
  udawalawe: [
    { name: "Elephant Herd Safari", description: "Observe over 250 resident elephants across open grasslands and reservoir landscapes in Sri Lanka's most reliable safari destination." },
    { name: "Elephant Transit Home", description: "Visit the rehabilitation center where rescued orphaned calves are cared for and prepared for release back into the wild." },
    { name: "Reservoir Wildlife", description: "Watch water buffalo, crocodiles, and diverse waterbirds gather at the scenic Udawalawe reservoir against a mountain backdrop." },
    { name: "Golden Hour Photography", description: "Capture herds bathed in warm afternoon light — the authentic safari atmosphere at its most cinematic." },
  ],
  "liptons-seat": [
    { name: "Sunrise at Lipton's Seat", description: "Hike pre-dawn to the legendary viewpoint where Sir Thomas Lipton surveyed his tea empire for an unforgettable sunrise panorama." },
    { name: "Dambatenne Tea Factory", description: "Tour the historic tea factory established by Lipton himself and witness the full Ceylon tea production process with a guided tasting." },
    { name: "Tea Plantation Walks", description: "Stroll through emerald tea estates on foot, meeting tea pluckers and immersing in the timeless rhythm of highland life." },
    { name: "St. Catherine's Seat", description: "Visit the lesser-known viewpoint offering equally spectacular vistas across the southern plains and coastline." },
  ],
  dambulla: [
    { name: "Cave Temple Exploration", description: "Wander through five ancient caves adorned with 153 Buddha statues and 2,100 square meters of vibrant murals." },
    { name: "Golden Temple", description: "Visit the modern Golden Temple entrance with its towering Buddha statue and panoramic valley views." },
    { name: "Ancient Art Appreciation", description: "Marvel at some of South Asia's finest surviving ancient murals, depicting the life of the Buddha." },
    { name: "Sunset Valley Views", description: "Take in sweeping vistas of the central plains from the temple's elevated rock perch." },
  ],
  wilpattu: [
    { name: "Leopard Tracking", description: "Search for wild leopards in Sri Lanka's largest national park, known for its healthy leopard population." },
    { name: "Villus Exploration", description: "Discover unique natural lake basins that sustain diverse wildlife across the park's vast landscape." },
    { name: "Sloth Bear Spotting", description: "Look for the elusive sloth bear, especially during the fruiting season when they forage in the forest." },
    { name: "Exclusive Safari", description: "Enjoy the tranquility of Wilpattu — far less crowded than Yala — for a truly immersive wilderness experience." },
  ],
  hiriketiya: [
    { name: "Surfing the Bay", description: "Ride gentle, consistent waves in the sheltered horseshoe bay — ideal for beginners and intermediates." },
    { name: "Beachfront Wellness", description: "Join oceanfront yoga sessions and Ayurvedic treatments at boutique wellness retreats." },
    { name: "Coastal Exploration", description: "Walk to nearby Coconut Tree Hill and Dickwella Beach for diverse coastal scenery." },
    { name: "Hummanaya Blow Hole", description: "Visit the world's second-largest blow hole, a short drive from the bay." },
  ],
  kalpitiya: [
    { name: "Sunrise Dolphin Watching", description: "Witness thousands of spinner dolphins leaping in the morning light — a breathtaking marine spectacle." },
    { name: "Kitesurfing", description: "Ride world-class wind conditions in the Kalpitiya lagoon during the summer monsoon season." },
    { name: "Bar Reef Snorkeling", description: "Explore one of Sri Lanka's largest coral reef systems teeming with tropical marine life." },
    { name: "Lagoon Kayaking", description: "Paddle through pristine lagoon waters surrounded by mangroves and migratory birdlife." },
  ],
  mannar: [
    { name: "Flamingo Watching", description: "Observe vast flocks of greater flamingos at Vankalai Sanctuary — a rare and spectacular sight." },
    { name: "Baobab Trees", description: "Visit the ancient 'Ali Baba' baobab trees, some of the largest and oldest on the island." },
    { name: "Adam's Bridge", description: "Walk the sandbank chain of Adam's Bridge (Rama Setu) connecting Sri Lanka to India." },
    { name: "Gulf of Mannar", description: "Explore the marine national park with its extraordinary biodiversity of coral, seagrass, and marine life." },
  ],
};

export default function DestinationDetail() {
  const { slug } = useParams();
  const dest = DESTINATIONS.find((d) => d.slug === slug);
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 600], [0, 150]);

  const experiences = useMemo(
    () => DESTINATION_EXPERIENCES[slug] || [],
    [slug]
  );

  if (!dest) {
    return (
      <div className="min-h-screen bg-[#0B0B0B] flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-display text-4xl text-foreground mb-4">
            Destination Not Found
          </h1>
          <Link to="/destinations" className="text-[#D4AF37] text-sm underline">
            View All Destinations
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0B0B0B] pb-24 sm:pb-0">
      {/* HERO */}
      <section className="relative h-[55vh] sm:h-[65vh] md:h-[75vh] overflow-hidden">
          <motion.div style={{ y: heroY }} className="absolute inset-0 scale-110">
            <img
              src={dest.image}
              alt={dest.name}
              className="w-full h-full object-cover"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-[#0B0B0B]/40 to-[#0B0B0B]/20" />
          <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 md:p-8 lg:p-16 safe-area-inset-bottom">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <p className="text-[9px] sm:text-xs text-[#D4AF37] tracking-[0.25em] sm:tracking-[0.3em] uppercase font-semibold mb-2">
                {dest.region}
              </p>
              <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-7xl xl:text-8xl font-light text-foreground mb-2 leading-tight">
                {dest.name}
              </h1>
              <p className="font-display text-base sm:text-xl text-foreground/60 italic">
                {dest.tagline}
              </p>
            </motion.div>
          </div>
        </section>

      <FloatingBackButton />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 py-6 sm:py-8 lg:py-12">
        {/* OVERVIEW */}
        <motion.div
          id="overview"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 sm:mb-16 lg:mb-20 max-w-3xl"
        >
          <p className="text-[10px] sm:text-xs tracking-[0.25em] sm:tracking-[0.3em] uppercase text-[#D4AF37] mb-3 sm:mb-4 font-semibold">
            Overview
          </p>
          <p className="text-sm sm:text-base lg:text-lg text-foreground/80 leading-relaxed font-body">
            {dest.description}
          </p>
        </motion.div>

        {/* ATTRACTIONS */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 sm:mb-16 lg:mb-20"
        >
          <h2 className="font-display text-xl sm:text-2xl lg:text-3xl font-light text-foreground mb-6 sm:mb-8">
            Top <span className="italic text-[#D4AF37]">Attractions</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            {dest.attractions.map((a, i) => (
              <div
                key={a}
                className="flex items-center gap-2 sm:gap-3 p-3 sm:p-4 border border-[#D4AF37]/10 bg-[#0F2747]/20 hover:border-[#D4AF37]/30 transition-all duration-300"
              >
                <span className="text-[9px] sm:text-xs text-[#D4AF37] font-display">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <MapPin size={12} className="sm:w-3.5 sm:h-3.5 text-[#D4AF37] flex-shrink-0" />
                <span className="text-[11px] sm:text-sm text-foreground/80">{a}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* EXPERIENCES */}
        {experiences.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 sm:mb-16 lg:mb-20"
          >
            <h2 className="font-display text-xl sm:text-2xl lg:text-3xl font-light text-foreground mb-6 sm:mb-8">
              Signature <span className="italic text-[#D4AF37]">Experiences</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              {experiences.map((exp) => (
                <div
                  key={exp.name}
                  className="group p-4 sm:p-6 border border-[#D4AF37]/10 bg-[#0F2747]/20 hover:border-[#D4AF37]/30 hover:bg-[#0F2747]/30 transition-all duration-500"
                >
                  <div className="flex items-start gap-3 sm:gap-4">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 border border-[#D4AF37]/30 flex items-center justify-center flex-shrink-0 group-hover:border-[#D4AF37]/60 transition-all duration-500">
                      <Sparkles size={14} className="sm:w-4 sm:h-4 text-[#D4AF37]" />
                    </div>
                    <div>
                      <h4 className="font-display text-base sm:text-lg font-light text-foreground mb-1 sm:mb-2 leading-tight">
                        {exp.name}
                      </h4>
                      <p className="text-[10px] sm:text-xs text-muted-foreground leading-relaxed">
                        {exp.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* BEST TIME TO VISIT */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 sm:mb-16 lg:mb-20"
        >
          <h2 className="font-display text-xl sm:text-2xl lg:text-3xl font-light text-foreground mb-6 sm:mb-8">
            Best Time to <span className="italic text-[#D4AF37]">Visit</span>
          </h2>
          <div className="p-4 sm:p-6 md:p-8 border border-[#D4AF37]/10 bg-[#0F2747]/20">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              <div>
                <div className="flex items-center gap-2 mb-2 sm:mb-3">
                  <Calendar size={14} className="sm:w-4 sm:h-4 text-[#D4AF37]" />
                  <p className="text-[9px] sm:text-[10px] tracking-[0.18em] sm:tracking-[0.2em] uppercase text-[#D4AF37] font-semibold">
                    Optimal Season
                  </p>
                </div>
                <p className="text-sm sm:text-base text-foreground/80 font-display">
                  {dest.bestSeason}
                </p>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-2 sm:mb-3">
                  <Sun size={14} className="sm:w-4 sm:h-4 text-[#D4AF37]" />
                  <p className="text-[9px] sm:text-[10px] tracking-[0.18em] sm:tracking-[0.2em] uppercase text-[#D4AF37] font-semibold">
                    Climate
                  </p>
                </div>
                <p className="text-[11px] sm:text-sm text-foreground/80">{dest.weather}</p>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
}