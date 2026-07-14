import React from "react";

export default function NotFoundPage() {
  return (
    <div className="min-h-screen w-full bg-[#F7F5F0] text-[#0F2A1D] flex flex-col items-center justify-center p-6 selection:bg-[#C5A85A]/30">
      
      {/* Subtle background blueprint style lines */}
      <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,transparent,transparent_20px,rgba(197,168,90,0.015)_20px,rgba(197,168,90,0.015)_21px)] pointer-events-none"></div>
      
      <div className="max-w-md text-center space-y-6 relative z-10">
        
        <div className="flex items-center justify-center gap-4">
          <div className="h-[1px] w-8 bg-[#C5A85A]"></div>
          <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-[#C5A85A]">
            Error Code 404
          </span>
          <div className="h-[1px] w-8 bg-[#C5A85A]"></div>
        </div>

        <h1 className="text-5xl font-light tracking-tight leading-none">
          Structure <span className="font-serif italic text-[#C5A85A]">Not Found</span>
        </h1>

        <p className="text-xs font-light tracking-wide text-[#0F2A1D]/80 leading-relaxed">
          The structural plan or page route you are trying to view does not exist in our active directory blueprint.
        </p>

        <div className="pt-4">
          <a
            href="/"
            className="inline-flex items-center px-6 py-3 border border-[#0F2A1D] text-[#0F2A1D] hover:bg-[#0F2A1D] hover:text-white text-xs tracking-widest uppercase font-light transition-all duration-300 rounded-xs"
          >
            &larr; Return to Blueprint
          </a>
        </div>

      </div>

    </div>
  );
}
