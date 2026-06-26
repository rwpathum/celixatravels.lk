import React from "react";
import { Link } from "react-router-dom";
import { Mail, MapPin, Phone } from "lucide-react";
import WhatsAppIcon from "@/components/ceylon/WhatsAppIcon";

export default function Footer() {
  return (
    <footer className="bg-[#0B0B0B] border-t border-[#D4AF37]/10 safe-area-inset-bottom">
      <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10 lg:gap-8 items-start">
          {/* Brand */}
          <div className="text-left">
            <Link to="/" className="inline-block mb-4 sm:mb-6">
              <div className="flex items-center gap-2 sm:gap-3">
                <img
                  src="https://media.base44.com/images/public/6a381b6a67aff0daf2d8d29e/244956881_Celixa1.png"
                  alt="CELIXA Ceylon"
                  className="h-10 w-10 sm:h-12 sm:w-12 md:h-14 md:w-14 object-contain drop-shadow-[0_0_8px_rgba(212,175,55,0.3)]" />
                
                <div className="flex flex-col leading-none">
                  

                  
                  

                  
                </div>
              </div>
            </Link>
            <p className="text-xs sm:text-sm text-[#C0C0C0] leading-relaxed mb-4 sm:mb-6 max-w-xs">
              Luxury Sri Lanka tourism experiences crafted for discerning international travelers.
            </p>
            <div className="flex items-center gap-2">
              <MapPin size={12} className="text-[#D4AF37] flex-shrink-0" />
              <span className="text-xs sm:text-sm text-[#C0C0C0]">Sri Lanka</span>
            </div>
          </div>

          {/* Navigate */}
          <div className="md:text-center">
            <h4 className="text-xs font-semibold tracking-[0.2em] uppercase text-[#D4AF37] mb-6">
              Navigate
            </h4>
            <ul className="space-y-4">
              <li>
                <Link
                  to="/"
                  className="text-sm text-[#C0C0C0] hover:text-[#D4AF37] transition-colors duration-300">
                  
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/destinations"
                  className="text-sm text-[#C0C0C0] hover:text-[#D4AF37] transition-colors duration-300">
                  
                  Destinations
                </Link>
              </li>
              <li>
                <Link
                  to="/inquiry"
                  className="text-sm text-[#C0C0C0] hover:text-[#D4AF37] transition-colors duration-300">
                  
                  Plan My Journey
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="md:text-right">
            <h4 className="text-xs font-semibold tracking-[0.2em] uppercase text-[#D4AF37] mb-6">
              Contact
            </h4>
            <ul className="space-y-4 md:flex md:flex-col md:items-end">
              <li>
                <a
                  href="mailto:contact.celixa@gmail.com"
                  className="inline-flex items-center gap-3 text-sm text-[#C0C0C0] hover:text-[#D4AF37] transition-colors duration-300">
                  
                  <Mail size={14} className="text-[#D4AF37] flex-shrink-0" />
                  contact.celixa@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+94767175566"
                  className="inline-flex items-center gap-3 text-sm text-[#C0C0C0] hover:text-[#D4AF37] transition-colors duration-300">
                  
                  <Phone size={14} className="text-[#D4AF37] flex-shrink-0" />
                  +94 76 717 5566
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/94767175566"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 text-sm text-[#C0C0C0] hover:text-[#D4AF37] transition-colors duration-300">
                  
                  <WhatsAppIcon size={14} className="text-[#D4AF37] flex-shrink-0" />
                  +94 76 717 5566
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Separator */}
        <div className="mt-16 golden-thread h-px opacity-30" />

        {/* Bottom Bar */}
        <div className="mt-8">
          <p className="text-xs text-[#C0C0C0] tracking-wide text-center">
            © {new Date().getFullYear()} CELIXA TRAVELS. All rights reserved.
          </p>
        </div>
      </div>
    </footer>);

}