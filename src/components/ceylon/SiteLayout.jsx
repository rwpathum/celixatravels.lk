import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import FloatingCTA from "./FloatingCTA";
import JourneyWizard from "./JourneyWizard";
import { JourneyWizardProvider } from "@/lib/JourneyWizardContext";

export default function SiteLayout() {
  return (
    <JourneyWizardProvider>
      <div className="min-h-screen bg-[#0A0A0B] text-foreground safe-area-inset-top safe-area-inset-bottom">
        <Navbar />
        <main className="pb-safe-area-inset-bottom">
          <Outlet />
        </main>
        <Footer />
        <FloatingCTA />
        <JourneyWizard />
      </div>
    </JourneyWizardProvider>
  );
}