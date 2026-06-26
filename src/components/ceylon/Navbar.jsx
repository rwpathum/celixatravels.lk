import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";

// Logo assets
const LOGO_WORDMARK = "https://media.base44.com/images/public/6a381b6a67aff0daf2d8d29e/446cd7ebc_CelixaTravels.png";

const NAV_LINKS = [
{ label: "Home", path: "/" },
{ label: "Destinations", path: "/destinations" }];


export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
        scrolled ?
        "bg-[#0B0B0B]/96 backdrop-blur-2xl border-b border-[#D4AF37]/20 shadow-[0_2px_40px_rgba(0,0,0,0.6)]" :
        "bg-transparent"}`
        }>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 sm:gap-3 group">
              <img
                src={LOGO_WORDMARK}
                alt="Celixa Travels"
                className="h-6 sm:h-7 lg:h-[50px] object-contain transition-all duration-500" />
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-12">
              {NAV_LINKS.map((link) =>
              <Link
                key={link.path}
                to={link.path}
                className={`text-xs font-body font-semibold tracking-ultra-wide uppercase transition-colors duration-300 ${
                location.pathname === link.path ?
                "text-gold" :
                "text-foreground/70 hover:text-gold"}`
                }>
                
                  {link.label}
                </Link>
              )}
            </div>

            {/* CTA & Mobile Nav */}
            <div className="flex items-center gap-3 sm:gap-4 lg:gap-6">
              <Link
                to="/inquiry"
                className="hidden lg:inline-flex items-center px-6 py-2.5 border border-[#D4AF37] text-gold text-xs font-semibold tracking-ultra-wide uppercase hover:bg-[#D4AF37] hover:text-[#0B0B0B] transition-all duration-500 shadow-[0_0_0_0_rgba(212,175,55,0)] hover:shadow-[0_0_20px_rgba(212,175,55,0.3)]">
                
                Plan My Journey
              </Link>
              
              {/* Mobile Nav Buttons */}
              <div className="flex lg:hidden items-center gap-3 sm:gap-4">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`min-h-[44px] flex items-center text-[10px] sm:text-xs font-body font-semibold tracking-wider uppercase transition-all duration-300 ${
                      location.pathname === link.path
                        ? "text-[#D4AF37] border-b border-[#D4AF37]"
                        : "text-foreground/70 hover:text-[#D4AF37]"
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </nav>

    </>);

}