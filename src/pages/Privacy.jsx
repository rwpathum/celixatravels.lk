import React from "react";
import { motion } from "framer-motion";

export default function Privacy() {
  return (
    <div className="min-h-screen bg-[#0A0A0B] pt-32 pb-24 px-6 lg:px-10">
      <div className="max-w-3xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="font-display text-4xl font-light text-foreground mb-8">
            Privacy <span className="italic text-gold">Policy</span>
          </h1>
          <div className="text-sm text-muted-foreground leading-relaxed space-y-6">
            <p>CELIXA Ceylon ("we," "our," or "us") is committed to protecting your personal information. This Privacy Policy explains how we collect, use, and safeguard your data when you use our website and services.</p>
            <h3 className="text-foreground font-display text-lg">Information We Collect</h3>
            <p>We collect personal information you voluntarily provide through our inquiry forms, including your name, email address, phone number, country of origin, travel preferences, and any additional information you share with us.</p>
            <h3 className="text-foreground font-display text-lg">How We Use Your Information</h3>
            <p>Your information is used solely to respond to your travel inquiries, design customized travel experiences, send booking confirmations, and improve our services. We do not sell, rent, or share your personal information with third parties for marketing purposes.</p>
            <h3 className="text-foreground font-display text-lg">Data Security</h3>
            <p>We implement industry-standard security measures to protect your personal data from unauthorized access, disclosure, or misuse.</p>
            <h3 className="text-foreground font-display text-lg">Contact Us</h3>
            <p>For questions about this Privacy Policy, please contact us at contact.celixa@gmail.com or +94 76 717 5566.</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}