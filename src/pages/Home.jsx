import React from "react";
import HeroSection from "@/components/ceylon/HeroSection";
import ExperiencesSection from "@/components/ceylon/ExperiencesSection";
import WhyCelixa from "@/components/ceylon/WhyCelixa";
import Testimonials from "@/components/ceylon/Testimonials";
import BottomCTA from "@/components/ceylon/BottomCTA";

export default function Home() {
  return (
    <>
      <HeroSection />
      <ExperiencesSection />
      <WhyCelixa />
      <Testimonials />
      <BottomCTA />
    </>
  );
}