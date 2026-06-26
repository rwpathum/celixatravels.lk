import React from "react";
import { motion } from "framer-motion";

export default function Terms() {
  return (
    <div className="min-h-screen bg-[#0A0A0B] pt-32 pb-24 px-6 lg:px-10">
      <div className="max-w-3xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="font-display text-4xl font-light text-foreground mb-8">
            Terms of <span className="italic text-gold">Service</span>
          </h1>
          <div className="text-sm text-muted-foreground leading-relaxed space-y-6">
            <p>Welcome to CELIXA Ceylon. By accessing and using our website and services, you agree to the following terms and conditions.</p>
            <h3 className="text-foreground font-display text-lg">Our Services</h3>
            <p>CELIXA Ceylon provides luxury travel planning and tour arrangement services for international travelers visiting Sri Lanka. All packages and itineraries are subject to availability and may be customized based on your preferences.</p>
            <h3 className="text-foreground font-display text-lg">Booking & Inquiries</h3>
            <p>Submitting an inquiry through our website does not constitute a booking. Our travel specialists will contact you to discuss your requirements and confirm arrangements. Final pricing and availability will be confirmed upon booking.</p>
            <h3 className="text-foreground font-display text-lg">Intellectual Property</h3>
            <p>All content on this website, including text, images, logos, and design, is the property of CELIXA Ceylon and may not be reproduced without written permission.</p>
            <h3 className="text-foreground font-display text-lg">Limitation of Liability</h3>
            <p>CELIXA Ceylon acts as a travel planning service. We partner with trusted local providers to deliver your experience. We are not liable for circumstances beyond our control, including weather, natural events, or third-party service disruptions.</p>
            <h3 className="text-foreground font-display text-lg">Contact</h3>
            <p>For any questions regarding these terms, please reach out at contact.celixa@gmail.com.</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}