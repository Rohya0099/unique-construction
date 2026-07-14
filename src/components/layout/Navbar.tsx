"use client";

import React, { useState, useEffect } from "react";
import { Menu, X, Compass, Mail, Phone } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface NavbarProps {
  activeSection?: string;
  onNavigate?: (section: string) => void;
}

export default function Navbar({ activeSection = "home", onNavigate }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { id: "home", label: "Home" },
    { id: "services", label: "Capabilities" },
    { id: "projects", label: "Portfolio" },
    { id: "gallery", label: "Gallery" },
  ];

  const handleItemClick = (id: string) => {
    setIsOpen(false);
    if (onNavigate) {
      onNavigate(id);
    } else {
      // Fallback for direct Next.js hash link navigation
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <header
      id="app-navbar"
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-400 ease-in-out"
      style={{
        transform: scrolled ? "translateY(-4px)" : "translateY(0)",
        backgroundColor: scrolled ? "rgba(10, 15, 12, 0.78)" : "rgba(10, 15, 12, 0)",
        backdropFilter: scrolled ? "blur(18px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(18px)" : "none",
        boxShadow: scrolled ? "0 4px 30px rgba(0, 0, 0, 0.15)" : "none",
      }}
    >
      <div className="w-full max-w-[1400px] mx-auto px-8 pt-5 pb-[18px] flex items-center justify-between relative">
        
        {/* Left: Logo */}
        <div className="flex-1 flex justify-start">
          <button
            onClick={() => handleItemClick("home")}
            className="flex items-center gap-3 text-left focus:outline-none group hover:scale-[1.03] transition-transform duration-300 ease-out"
          >
            <Compass className="w-6 h-6 text-[#C5A85A] transition-colors duration-300" />
            <div>
              <h1 className="font-normal text-sm tracking-[0.2em] uppercase leading-none text-white">
                Unique
              </h1>
              <span className="text-[10px] text-[#C5A85A] font-light tracking-[0.3em] uppercase block mt-0.5">
                Construction
              </span>
            </div>
          </button>
        </div>

        {/* Center: Navigation Links (Perfectly Centered) */}
        <nav className="hidden lg:flex items-center space-x-[36px] xl:space-x-[44px]">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleItemClick(item.id)}
              className={`relative text-[11px] font-medium tracking-[0.12em] uppercase focus:outline-none py-1.5 transition-colors cursor-pointer duration-300 group ${
                activeSection === item.id
                  ? "text-[#C5A85A]"
                  : "text-white/80 hover:text-[#C5A85A]"
              }`}
            >
              {item.label}
              {/* Gold underline grows from center */}
              <span
                className={`absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#C5A85A] transition-transform duration-300 origin-center ${
                  activeSection === item.id ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                }`}
              />
            </button>
          ))}
        </nav>

        {/* Right: CTA Button */}
        <div className="flex-1 hidden lg:flex justify-end">
          <button
            onClick={() => handleItemClick("enquire")}
            className="h-[46px] px-[26px] rounded-[14px] bg-[#C5A85A] text-[#0F2A1D] font-medium tracking-[0.12em] uppercase text-[11px] flex items-center justify-center transition-all duration-300 ease-out hover:-translate-y-[2px] hover:shadow-lg hover:shadow-[#C5A85A]/30 cursor-pointer"
          >
            Enquire Now
          </button>
        </div>

        {/* Mobile Toggle Trigger */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden focus:outline-none transition-colors duration-300 z-50 text-white hover:text-[#C5A85A] cursor-pointer"
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Elegant Bottom Divider */}
      <div
        className="absolute bottom-0 left-[4%] right-[4%] h-[1px] transition-opacity duration-300"
        style={{ backgroundColor: "rgba(255, 255, 255, 0.08)" }}
      />

      {/* Mobile Slide-out Menu Panel (Full screen menu) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: "100%", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "100%", opacity: 0 }}
            transition={{ type: "tween", duration: 0.4, ease: "easeInOut" }}
            className="fixed inset-0 z-40 bg-[#0A0F0C] flex flex-col justify-between p-8 pt-28 lg:hidden"
          >
            <div className="flex flex-col space-y-6 justify-center items-center flex-1">
              {navItems.map((item, idx) => (
                <motion.button
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 + 0.1 }}
                  key={item.id}
                  onClick={() => handleItemClick(item.id)}
                  className={`text-center text-lg font-medium tracking-[0.2em] uppercase py-2 transition-colors cursor-pointer ${
                    activeSection === item.id
                      ? "text-[#C5A85A]"
                      : "text-white/80 hover:text-white"
                  }`}
                >
                  {item.label}
                </motion.button>
              ))}

              <motion.button
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navItems.length * 0.05 + 0.1 }}
                onClick={() => handleItemClick("enquire")}
                className="mt-8 h-[46px] px-[26px] rounded-[14px] bg-[#C5A85A] text-[#0F2A1D] font-medium tracking-[0.12em] uppercase text-[11px] flex items-center justify-center transition-all duration-300 ease-out hover:-translate-y-[2px] hover:shadow-lg hover:shadow-[#C5A85A]/30 cursor-pointer"
              >
                Enquire Now
              </motion.button>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="flex flex-col items-center gap-3 pt-6 border-t border-white/5"
            >
              <a
                href="mailto:kiranpatil3534@gmail.com"
                className="flex items-center gap-3 text-xs font-light text-white/60 hover:text-[#C5A85A] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#C5A85A]" />
                kiranpatil3534@gmail.com
              </a>
              <a
                href="tel:+918459081484"
                className="flex items-center gap-3 text-xs font-light text-white/60 hover:text-[#C5A85A] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#C5A85A]" />
                +91 8459081484
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
