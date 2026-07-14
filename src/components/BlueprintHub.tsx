"use client";

import React, { useState } from "react";
import { FolderTree, FileCode, Check, Copy, HardHat, Database, ChevronRight, Terminal } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { blueprintFiles } from "../data/blueprintCode";

export default function BlueprintHub() {
  const [selectedFileIndex, setSelectedFileIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  const currentFile = blueprintFiles[selectedFileIndex];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(currentFile.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy code to clipboard", err);
    }
  };

  const asciiTree = `unique-construction-nextjs15/
├── prisma/
│   └── schema.prisma             # Supabase PG Models
├── src/
│   ├── app/
│   │   ├── (public)/
│   │   │   └── layout.tsx         # Layout & SEO Meta
│   │   └── globals.css           # Custom Scrollbars & Reset
│   ├── components/
│   │   └── layout/
│   │       ├── Navbar.tsx         # Elegant Sticky Nav Desk
│   │       └── Footer.tsx         # Strategic Brand Footer
│   └── lib/
│       ├── prisma.ts             # Prisma Client Pool
│       └── supabase.ts           # Supabase JS Connector
└── tailwind.config.ts            # Architectural Beige Palette`;

  return (
    <section id="blueprints" className="py-24 bg-white border-y border-[#C5A85A]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="max-w-2xl mb-16">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C5A85A] animate-pulse"></span>
            <span className="text-[10px] text-[#C5A85A] font-light tracking-[0.3em] uppercase">
              Developer Blueprint Hub
            </span>
          </div>
          <h2 className="text-2xl md:text-4xl text-[#0F2A1D] font-normal tracking-wide mb-4">
            Next.js 15 & Prisma System Architecture
          </h2>
          <p className="text-sm font-light tracking-normal text-[#0F2A1D]/90 leading-relaxed">
            An advanced architectural template designed specifically for civil engineering and construction firms. Built using the Next.js 15 App Router, Tailwind CSS, and Prisma connected to Supabase PostgreSQL.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: ASCII Tree & File Explorer */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Folder Tree ASCII Box */}
            <div className="bg-[#F7F5F0] rounded-sm p-6 border border-[#C5A85A]/30 shadow-fine-border relative overflow-hidden">
              <div className="absolute inset-0 bg-blueprint-lines opacity-[0.05] pointer-events-none"></div>
              <div className="relative z-10 flex items-center gap-2.5 mb-4 border-b border-[#C5A85A]/20 pb-3">
                <FolderTree className="w-4 h-4 text-[#C5A85A]" />
                <span className="text-[11px] font-normal text-[#0F2A1D] tracking-wider uppercase">
                  Workspace File Tree
                </span>
              </div>
              <pre className="relative z-10 font-mono text-[11px] text-[#0F2A1D]/90 leading-relaxed overflow-x-auto whitespace-pre">
                {asciiTree}
              </pre>
            </div>

            {/* Config & Code Selector List */}
            <div className="space-y-2">
              <span className="text-[10px] text-[#C5A85A] font-light tracking-widest uppercase block px-1">
                Select Component Blueprint
              </span>
              <div className="grid grid-cols-1 gap-2">
                {blueprintFiles.map((file, idx) => (
                  <button
                    key={file.path}
                    onClick={() => setSelectedFileIndex(idx)}
                    className={`flex items-center justify-between p-3.5 text-left rounded-sm border transition-all duration-300 group cursor-pointer ${
                      selectedFileIndex === idx
                        ? "bg-[#0F2A1D] text-white border-[#0F2A1D] shadow-md"
                        : "bg-[#F7F5F0] text-[#0F2A1D]/80 border-[#C5A85A]/30 hover:border-[#C5A85A] hover:bg-white"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <FileCode className={`w-4 h-4 ${selectedFileIndex === idx ? "text-[#C5A85A]" : "text-[#0F2A1D]/50 group-hover:text-[#C5A85A]"}`} />
                      <div>
                        <p className="text-[11px] tracking-wide font-normal leading-none mb-1">
                          {file.name}
                        </p>
                        <p className={`text-[9px] font-light truncate max-w-[220px] ${selectedFileIndex === idx ? "text-white/60" : "text-[#0F2A1D]/60"}`}>
                          {file.path}
                        </p>
                      </div>
                    </div>
                    <ChevronRight className={`w-3.5 h-3.5 transition-transform ${selectedFileIndex === idx ? "text-[#C5A85A] translate-x-0.5" : "text-[#0F2A1D]/30 group-hover:text-[#C5A85A]"}`} />
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Code Viewer Block */}
          <div className="lg:col-span-7">
            <div className="bg-[#0F2A1D] rounded-sm border border-[#C5A85A]/30 shadow-luxury-elevation overflow-hidden">
              
              {/* Code Panel Header bar */}
              <div className="bg-[#0F2A1D]/95 border-b border-[#C5A85A]/25 px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Terminal className="w-4 h-4 text-[#C5A85A]" />
                  <div>
                    <span className="text-[11px] font-light text-white tracking-wider uppercase block">
                      {currentFile.name}
                    </span>
                    <span className="text-[9px] text-[#C5A85A] font-mono">
                      /{currentFile.path}
                    </span>
                  </div>
                </div>

                {/* Copy Button */}
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-1.5 px-3 py-1.5 border border-[#C5A85A]/30 hover:border-[#C5A85A] text-white hover:text-[#C5A85A] rounded-sm text-[9px] font-mono tracking-widest uppercase transition-all duration-200 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#C5A85A]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Code</span>
                    </>
                  )}
                </button>
              </div>

              {/* Code Description Bar */}
              <div className="bg-white/[0.02] border-b border-[#C5A85A]/20 px-6 py-3">
                <p className="text-[11px] text-white/60 font-light leading-relaxed">
                  {currentFile.description}
                </p>
              </div>

              {/* Monospace Code Editor View */}
              <div className="p-6 overflow-auto max-h-[500px]">
                <pre className="font-mono text-[11px] text-white/90 leading-relaxed overflow-x-auto whitespace-pre">
                  {currentFile.code}
                </pre>
              </div>

              {/* NextJS & Prisma Indicator Footer */}
              <div className="bg-[#0F2A1D]/95 border-t border-[#C5A85A]/20 px-6 py-3.5 flex items-center justify-between text-[9px] font-mono text-[#C5A85A]">
                <div className="flex items-center gap-1.5">
                  <Database className="w-3 h-3 text-[#C5A85A]" />
                  <span>Supabase PostgreSQL Enabled</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <HardHat className="w-3 h-3 text-[#C5A85A]" />
                  <span>Next.js 15 App Router</span>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
