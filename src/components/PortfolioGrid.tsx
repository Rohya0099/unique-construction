"use client";

import React, { useState } from "react";
import { Project, ProjectStatus } from "../types";
import { MapPin, Calendar, CreditCard, Layers, Compass, HardHat, Building } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import Image from "./ui/Image";

interface PortfolioGridProps {
  projects: Project[];
}

export default function PortfolioGrid({ projects }: PortfolioGridProps) {
  const [activeCategory, setActiveCategory] = useState<"ALL" | "Residential" | "Commercial" | "Infrastructure">("ALL");

  const categories = ["ALL", "Residential", "Commercial", "Infrastructure"] as const;

  const filteredProjects = projects.filter(
    (p) => activeCategory === "ALL" || p.category === activeCategory
  );

  const getStatusLabel = (status: ProjectStatus) => {
    switch (status) {
      case "COMPLETED":
        return { label: "Completed Landmark", bg: "bg-[#0F2A1D] text-white border-[#0F2A1D]", dot: "bg-[#C5A85A]" };
      case "UNDER_CONSTRUCTION":
        return { label: "In Active Build", bg: "bg-amber-50 text-amber-800 border-[#C5A85A]/30", dot: "bg-[#C5A85A] animate-ping" };
      case "PLANNING":
        return { label: "In Engineering & Design", bg: "bg-white text-[#0F2A1D] border-[#C5A85A]/30", dot: "bg-gray-400" };
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Residential":
        return <Building className="w-3.5 h-3.5 text-[#C5A85A]" />;
      case "Commercial":
        return <Building className="w-3.5 h-3.5 text-[#C5A85A]" />;
      case "Infrastructure":
        return <HardHat className="w-3.5 h-3.5 text-[#C5A85A]" />;
      default:
        return <Compass className="w-3.5 h-3.5 text-[#C5A85A]" />;
    }
  };

  return (
    <section id="projects" className="py-24 bg-white border-t border-[#C5A85A]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title Grid */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-xl">
            <div className="flex items-center gap-2 mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C5A85A]"></span>
              <span className="text-[10px] text-[#C5A85A] font-light tracking-[0.3em] uppercase">
                Unique Construction Portfolio
              </span>
            </div>
            <h2 className="text-2xl md:text-4xl text-[#0F2A1D] font-normal tracking-wide mb-4">
              Structural & Architectural Milestones
            </h2>
            <p className="text-sm font-light tracking-normal text-[#0F2A1D]/90 leading-relaxed">
              Explore our select residential, commercial, and civil engineering projects across Sangli, Maharashtra. Crafted with impeccable precision, durable concrete frames, and luxurious finishes.
            </p>
          </div>

          {/* Filtering Categories */}
          <div className="flex flex-wrap items-center gap-2 bg-[#F7F5F0] p-1 border border-[#C5A85A]/30 rounded-sm shrink-0">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 text-[10px] font-light tracking-widest uppercase transition-all duration-300 rounded-xs cursor-pointer ${
                  activeCategory === cat
                    ? "bg-[#0F2A1D] text-white shadow-sm"
                    : "text-[#0F2A1D]/70 hover:text-[#0F2A1D] hover:bg-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Project Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              const statusConf = getStatusLabel(project.status);
              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  key={project.id}
                  className="bg-[#F7F5F0] border border-[#C5A85A]/30 rounded-sm overflow-hidden flex flex-col group hover:border-[#C5A85A] hover:bg-white hover:shadow-luxury-elevation transition-all duration-300"
                >
                  {/* Aspect Ratio Card Image */}
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#F7F5F0] relative">
                    <Image
                      src={project.images[0]}
                      alt={project.title}
                      fill
                      referrerPolicy="no-referrer"
                      className="group-hover:scale-105 transition-transform duration-700 ease-out"
                    />

                    {/* Status Badge overlay */}
                    <div className="absolute top-4 left-4 group-hover:opacity-0 transition-opacity duration-300">
                      <span className={`px-2.5 py-1 text-[8px] font-light tracking-[0.2em] uppercase border rounded-sm flex items-center gap-1.5 ${statusConf.bg}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${statusConf.dot}`}></span>
                        {statusConf.label}
                      </span>
                    </div>

                    {/* Category Label Overlay */}
                    <div className="absolute bottom-4 left-4 group-hover:opacity-0 transition-opacity duration-300">
                      <span className="px-2 py-1 text-[8px] font-light tracking-[0.15em] bg-white/90 backdrop-blur-xs border border-[#C5A85A]/30 rounded-sm text-[#0F2A1D] flex items-center gap-1.5 shadow-sm uppercase">
                        {getCategoryIcon(project.category)}
                        {project.category}
                      </span>
                    </div>

                    {/* Smooth Hover Fade-In Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0F2A1D]/95 via-[#0F2A1D]/80 to-[#0F2A1D]/45 opacity-0 group-hover:opacity-100 transition-all duration-300 ease-in-out flex flex-col justify-between p-6">
                      <div className="flex justify-between items-start">
                        {/* Hover Status Label */}
                        <span className="px-2.5 py-1 text-[8px] font-medium tracking-[0.2em] uppercase border border-[#C5A85A]/40 rounded-sm bg-[#0F2A1D]/85 text-[#C5A85A] flex items-center gap-1.5">
                          <span className={`w-1.5 h-1.5 rounded-full ${statusConf.dot}`}></span>
                          {statusConf.label}
                        </span>

                        {/* Hover Category Label */}
                        <span className="px-2 py-1 text-[8px] font-medium tracking-[0.15em] bg-[#C5A85A]/10 backdrop-blur-xs border border-[#C5A85A]/30 rounded-sm text-[#C5A85A] flex items-center gap-1.5 uppercase">
                          {getCategoryIcon(project.category)}
                          {project.category}
                        </span>
                      </div>

                      <div>
                        <span className="text-[8px] text-[#C5A85A] font-light tracking-wider uppercase block mb-1">
                          Completion Date
                        </span>
                        <div className="flex items-center gap-2 text-white">
                          <Calendar className="w-4 h-4 text-[#C5A85A] shrink-0" />
                          <span className="text-xs font-mono font-medium tracking-wide uppercase">
                            {project.completionDate}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Card Content details */}
                  <div className="p-6 flex-grow flex flex-col justify-between">
                    <div>
                      <h3 className="text-[#0F2A1D] font-normal text-base tracking-wide leading-snug mb-2 group-hover:text-[#C5A85A] transition-colors">
                        {project.title}
                      </h3>
                      
                      <p className="text-xs text-[#0F2A1D]/90 font-light tracking-normal leading-relaxed mb-6">
                        {project.description}
                      </p>
                    </div>

                    {/* Bottom Specs list in fine print */}
                    <div className="grid grid-cols-3 gap-2 pt-4 border-t border-[#C5A85A]/25 text-[10px] font-mono text-[#0F2A1D]/80">
                      <div>
                        <span className="text-[8px] text-[#C5A85A] font-light tracking-wider uppercase block mb-1">
                          Location
                        </span>
                        <span className="flex items-center gap-1 truncate uppercase">
                          <MapPin className="w-3 h-3 text-[#C5A85A]/80 shrink-0" />
                          {project.location.split(",")[0]}
                        </span>
                      </div>
                      <div>
                        <span className="text-[8px] text-[#C5A85A] font-light tracking-wider uppercase block mb-1">
                          Budget Est
                        </span>
                        <span className="flex items-center gap-1 truncate uppercase font-medium">
                          <CreditCard className="w-3 h-3 text-[#C5A85A]/80 shrink-0" />
                          {project.budget}
                        </span>
                      </div>
                      <div>
                        <span className="text-[8px] text-[#C5A85A] font-light tracking-wider uppercase block mb-1">
                          Timeline
                        </span>
                        <span className="flex items-center gap-1 truncate uppercase">
                          <Calendar className="w-3 h-3 text-[#C5A85A]/80 shrink-0" />
                          {project.completionDate.split(" ")[0]} {project.completionDate.split(" ")[1] || ""}
                        </span>
                      </div>
                    </div>

                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
