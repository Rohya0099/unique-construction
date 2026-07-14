"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

const projectsList = [
  {
    id: "p1",
    title: "The Patil Villa",
    category: "Residential",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80",
    location: "Vishrambag, Sangli",
    desc: "A luxury 4 BHK independent concrete-frame bungalow with a cantilevered deck, custom architectural glass panels, and rainwater harvesting.",
    budget: "₹85 Lakhs",
    timeline: "Nov 2024"
  },
  {
    id: "p2",
    title: "Kulkarni Commercial Arcade",
    category: "Commercial",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80",
    location: "Miraj Road, Sangli",
    desc: "Structural design, PMC oversight, and concrete construction of a G+3 high-density retail space with seismic-resistant shear wall structures.",
    budget: "₹2.1 Cr",
    timeline: "May 2025"
  },
  {
    id: "p3",
    title: "Sangli Highway Viaduct Column",
    category: "Ongoing",
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=80",
    location: "Sangli Bypass, MH",
    desc: "Bridge design consultation, soil mechanics analysis, foundation piling, and pre-stressed concrete slab implementation for safety bypass.",
    budget: "₹4.5 Cr",
    timeline: "Mar 2027"
  },
  {
    id: "p4",
    title: "The Golden Meadows",
    category: "Residential",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
    location: "Wanlesswadi, Sangli",
    desc: "An eco-friendly architectural masterpiece using AAC light-weight blocks, passive solar cooling, and fine teak wood carvings.",
    budget: "₹1.2 Cr",
    timeline: "Jan 2026"
  }
];

export default function ProjectsPage() {
  const [filter, setFilter] = useState<"All" | "Residential" | "Commercial" | "Ongoing">("All");
  const [activeImage, setActiveImage] = useState<string | null>(null);

  const filtered = projectsList.filter(
    (p) => filter === "All" || p.category === filter
  );

  return (
    <div className="bg-white min-h-screen text-[#0F2A1D] px-6 md:px-16 py-20 max-w-7xl mx-auto selection:bg-[#C5A85A]/30">
      
      <div className="flex items-center justify-between flex-wrap gap-6 mb-16">
        <div>
          <div className="flex items-center gap-4 mb-2">
            <div className="h-[1px] w-12 bg-[#C5A85A]"></div>
            <span className="text-[10px] tracking-[0.3em] uppercase opacity-70 text-[#C5A85A] font-light">
              Engineering Records
            </span>
          </div>
          <h1 className="text-4xl font-light tracking-tight">
            Our <span className="font-serif italic text-[#C5A85A]">Landmarks</span>
          </h1>
        </div>

        {/* Dynamic Minimal Filter Buttons */}
        <div className="flex items-center gap-2 border-b border-[#C5A85A]/20 pb-1">
          {["All", "Residential", "Commercial", "Ongoing"].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat as any)}
              className={`px-4 py-2 text-[10px] tracking-widest uppercase transition-all duration-300 font-light ${
                filter === cat
                  ? "text-[#C5A85A] font-normal"
                  : "text-[#0F2A1D]/60 hover:text-[#0F2A1D]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <AnimatePresence mode="popLayout">
          {filtered.map((project) => (
            <motion.div
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}
              key={project.id}
              className="group cursor-zoom-in"
              onClick={() => setActiveImage(project.image)}
            >
              <div className="aspect-[3/2] w-full overflow-hidden bg-[#F7F5F0] border border-[#C5A85A]/20 relative">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-[#0F2A1D]/10 group-hover:bg-transparent transition-colors duration-300"></div>
              </div>
              <div className="mt-4 space-y-1">
                <div className="flex justify-between items-center text-[10px] tracking-widest uppercase text-[#C5A85A]">
                  <span>{project.category}</span>
                  <span>{project.budget}</span>
                </div>
                <h3 className="text-base font-light text-[#0F2A1D]">{project.title}</h3>
                <p className="text-xs text-[#0F2A1D]/70 font-light line-clamp-2 leading-relaxed">
                  {project.desc}
                </p>
                <div className="text-[10px] text-[#0F2A1D]/50 pt-1">
                  Location: {project.location} &bull; Done: {project.timeline}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Un-cluttered lightweight Full Screen Image Preview Modal using Framer Motion */}
      <AnimatePresence>
        {activeImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-[#0F2A1D]/95 z-[999] flex items-center justify-center p-4 cursor-zoom-out"
            onClick={() => setActiveImage(null)}
          >
            <button 
              className="absolute top-8 right-8 text-[#F7F5F0]/80 hover:text-[#C5A85A] text-xs tracking-widest uppercase font-light"
              onClick={() => setActiveImage(null)}
            >
              Close [ESC]
            </button>
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="max-w-5xl max-h-[80vh] overflow-hidden border border-[#C5A85A]/30 shadow-2xl"
            >
              <img 
                src={activeImage} 
                alt="Enlarged Landmark Snapshot" 
                className="max-w-full max-h-[80vh] object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
