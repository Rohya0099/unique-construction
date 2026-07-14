"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Image from "../../../components/ui/Image";

const galleryList = [
  {
    id: "g1",
    imageUrl: "https://images.unsplash.com/photo-1503387762458-7e52d4ef013c?auto=format&fit=crop&w=800&q=80",
    caption: "Architectural drawings and drafting table at Unique Construction's Sangli desk.",
    category: "Designs & Blueprints"
  },
  {
    id: "g2",
    imageUrl: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=80",
    caption: "RCC column cast casting progress under strict PMC guidelines at a commercial site.",
    category: "Site Progress"
  },
  {
    id: "g3",
    imageUrl: "https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?auto=format&fit=crop&w=800&q=80",
    caption: "Structural reinforcement site inspection checking concrete mesh grids before casting.",
    category: "Site Progress"
  },
  {
    id: "g4",
    imageUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
    caption: "Elite completed residential turnkey bungalow with concrete accents and warm landscaping.",
    category: "Finished Landmarks"
  },
  {
    id: "g5",
    imageUrl: "https://images.unsplash.com/photo-1581094288338-2314dddb7ecc?auto=format&fit=crop&w=800&q=80",
    caption: "Detailed structural blueprint modeling with heavy industrial grade scale rulers.",
    category: "Designs & Blueprints"
  },
  {
    id: "g6",
    imageUrl: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80",
    caption: "Finished commercial landmark structural facade on Miraj Road.",
    category: "Finished Landmarks"
  }
];

export default function GalleryPage() {
  const [filter, setFilter] = useState<"All" | "Designs & Blueprints" | "Site Progress" | "Finished Landmarks">("All");
  const [activeImage, setActiveImage] = useState<string | null>(null);

  const filtered = galleryList.filter(
    (item) => filter === "All" || item.category === filter
  );

  return (
    <div className="bg-white min-h-screen text-[#0F2A1D] px-6 md:px-16 py-20 max-w-7xl mx-auto selection:bg-[#C5A85A]/30">
      
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
        <div>
          <div className="flex items-center gap-4 mb-2">
            <div className="h-[1px] w-12 bg-[#C5A85A]"></div>
            <span className="text-[10px] tracking-[0.3em] uppercase opacity-70 text-[#C5A85A] font-light">
              Media Archives
            </span>
          </div>
          <h1 className="text-4xl font-light tracking-tight">
            Raw <span className="font-serif italic text-[#C5A85A]">Chronicles</span>
          </h1>
        </div>

        {/* Minimalist Filter Toggle */}
        <div className="flex flex-wrap items-center gap-2 border-b border-[#C5A85A]/20 pb-1">
          {["All", "Designs & Blueprints", "Site Progress", "Finished Landmarks"].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat as any)}
              className={`px-3 py-1.5 text-[10px] tracking-widest uppercase transition-all duration-300 font-light ${
                filter === cat
                  ? "text-[#C5A85A] font-normal"
                  : "text-[#0F2A1D]/60 hover:text-[#0F2A1D]"
              }`}
            >
              {cat.split(" ")[0]}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {filtered.map((item) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.3 }}
              key={item.id}
              className="group relative aspect-square overflow-hidden bg-[#F7F5F0] border border-[#C5A85A]/25 cursor-zoom-in"
              onClick={() => setActiveImage(item.imageUrl)}
            >
              <Image 
                src={item.imageUrl} 
                alt={item.caption} 
                fill
                className="transition-transform duration-500 ease-out group-hover:scale-103"
              />
              <div className="absolute inset-0 bg-[#0F2A1D]/10 group-hover:bg-transparent transition-colors"></div>
              
              <div className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-[#0F2A1D]/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-white text-left">
                <span className="text-[8px] font-mono tracking-widest text-[#C5A85A] uppercase block mb-1">
                  {item.category}
                </span>
                <p className="text-[10px] font-light leading-relaxed">
                  {item.caption}
                </p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Lightbox Modal */}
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
              className="max-w-5xl max-h-[80vh] overflow-hidden border border-[#C5A85A]/30"
            >
              <Image 
                src={activeImage} 
                alt="Enlarged Landmark" 
                width="100%"
                height="auto"
                style={{ maxHeight: "80vh", objectFit: "contain" }}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
