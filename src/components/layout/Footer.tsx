"use client";

import React from "react";
import { Compass, Phone, Mail, MapPin, Building, Calendar } from "lucide-react";

interface FooterProps {
  onNavigate?: (section: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleLinkClick = (id: string) => {
    if (onNavigate) {
      onNavigate(id);
    } else {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <footer id="app-footer" className="bg-[#0F2A1D] text-white/90 font-light border-t border-[#C5A85A]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
          
          {/* Brand Presentation Column */}
          <div className="space-y-6 md:col-span-2 pr-0 md:pr-12">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 border border-[#C5A85A]/40 flex items-center justify-center rounded-sm bg-white/5 text-[#C5A85A]">
                <Compass className="w-5 h-5 font-light" />
              </div>
              <div>
                <h3 className="text-white font-light text-base tracking-[0.25em] uppercase leading-none">
                  Unique
                </h3>
                <span className="text-[10px] text-[#C5A85A] font-light tracking-[0.3em] uppercase block mt-1">
                  Construction
                </span>
              </div>
            </div>
            
            <p className="text-white/60 text-xs leading-relaxed tracking-wide max-w-sm">
              We specialize in elite civil engineering, state-of-the-art structural design, and premium residential & commercial turnkey construction. Delivering architectural milestones since 2018.
            </p>

            <div className="flex items-center gap-2 text-[11px] text-[#C5A85A]/80 tracking-widest uppercase">
              <Calendar className="w-3.5 h-3.5" />
              <span>Established 2018</span>
            </div>
          </div>

          {/* Quick Navigational Links Column */}
          <div className="space-y-6">
            <h4 className="text-[#C5A85A] font-light text-[11px] tracking-[0.25em] uppercase">
              Navigation
            </h4>
            <ul className="space-y-3">
              {[
                { id: "home", label: "Home Base" },
                { id: "services", label: "Our Capabilities" },
                { id: "projects", label: "Project Portfolio" },
                { id: "gallery", label: "Media Gallery" },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => handleLinkClick(link.id)}
                    className="text-white/60 hover:text-[#C5A85A] text-xs font-light tracking-wide hover:translate-x-1 transition-all duration-300 focus:outline-none cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Address & Communication Column */}
          <div className="space-y-6">
            <h4 className="text-[#C5A85A] font-light text-[11px] tracking-[0.25em] uppercase">
              Contact Desk
            </h4>
            
            <div className="space-y-4">
              <div className="flex items-start gap-3 text-xs text-white/70">
                <MapPin className="w-4 h-4 text-[#C5A85A] shrink-0 mt-0.5" />
                <span className="leading-relaxed tracking-wide">
                  Sangli - Miraj Road,
                  <br />
                  Sangli, Maharashtra,
                  <br />
                  India - 416416
                </span>
              </div>

              <div className="space-y-2 pt-2 border-t border-white/5">
                <a
                  href="mailto:kiranpatil3534@gmail.com"
                  className="flex items-center gap-3 text-xs text-white/60 hover:text-[#C5A85A] transition-colors py-1 group"
                >
                  <Mail className="w-4 h-4 text-[#C5A85A] group-hover:scale-110 transition-transform" />
                  <span className="tracking-wide">kiranpatil3534@gmail.com</span>
                </a>
                
                <a
                  href="tel:+918459081484"
                  className="flex items-center gap-3 text-xs text-white/60 hover:text-[#C5A85A] transition-colors py-1 group"
                >
                  <Phone className="w-4 h-4 text-[#C5A85A] group-hover:scale-110 transition-transform" />
                  <span className="tracking-wide">+91 8459081484</span>
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Legal bar */}
        <div className="mt-16 md:mt-24 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-[10px] text-white/40 tracking-wider uppercase">
          <div className="flex flex-col md:flex-row items-center gap-1.5 md:gap-4 text-center md:text-left">
            <span>&copy; {currentYear} Unique Construction. All rights reserved.</span>
            <span className="hidden md:inline text-[#C5A85A]/40">|</span>
            <span>Chief Engineer: Kiran Patil (Civil Engineer)</span>
          </div>
          <div className="flex items-center gap-1">
            <span>Location: </span>
            <span className="text-[#C5A85A]">Sangli, MH, IN</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
