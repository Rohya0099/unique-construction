import React from "react";

export default function AboutPage() {
  return (
    <div className="bg-white min-h-screen text-[#0F2A1D] px-6 md:px-16 py-20 max-w-5xl mx-auto selection:bg-[#C5A85A]/30">
      
      {/* Dynamic Profile Section */}
      <div className="flex items-center gap-4 mb-8">
        <div className="h-[1px] w-12 bg-[#C5A85A]"></div>
        <span className="text-[10px] tracking-[0.3em] uppercase opacity-70 text-[#C5A85A] font-light">
          Editorial Profile
        </span>
      </div>

      <h1 className="text-4xl md:text-5xl font-light mb-16 tracking-tight">
        Kiran Patil <br />
        <span className="font-serif italic text-[#C5A85A]">Civil Engineer & Constructor</span>
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
        <div className="md:col-span-4 flex flex-col gap-6">
          <div className="aspect-[3/4] bg-[#F7F5F0] border border-[#C5A85A]/30 overflow-hidden relative">
            <img 
              src="https://images.unsplash.com/photo-1581094288338-2314dddb7ecc?auto=format&fit=crop&w=800&q=80" 
              alt="Engineering Precision" 
              className="w-full h-full object-cover grayscale opacity-90"
            />
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-[9px] tracking-widest uppercase opacity-50">Credentials</span>
            <span className="text-xs font-light">B.E. Civil Engineering</span>
            <span className="text-xs font-light">Licensed Structural Designer</span>
          </div>
        </div>

        <div className="md:col-span-8 flex flex-col gap-12 font-light text-sm leading-relaxed text-[#0F2A1D]/90">
          <div className="space-y-4">
            <h3 className="text-xs tracking-widest uppercase text-[#C5A85A] font-normal">I. Philosophy of Precision</h3>
            <p>
              Under Kiran Patil's direction, Unique Construction has prioritized engineering precision over superficial speed. Based in Sangli, Maharashtra, our work integrates exact structural math, rigorous load-bearing calibrations, and premium raw material allocations.
            </p>
          </div>

          <div className="h-[1px] bg-[#C5A85A]/20"></div>

          <div className="space-y-4">
            <h3 className="text-xs tracking-widest uppercase text-[#C5A85A] font-normal">II. Structural Integrity</h3>
            <p>
              We firmly believe that architectural landmarks are meant to span generations. By adhering rigorously to Bureau of Indian Standards (BIS) parameters, we make sure that our foundation systems—even on Sangli's complex clay soils—possess maximum seismic resistance and durable framing.
            </p>
          </div>

          <div className="h-[1px] bg-[#C5A85A]/20"></div>

          <div className="space-y-4">
            <h3 className="text-xs tracking-widest uppercase text-[#C5A85A] font-normal">III. Sustainable Execution</h3>
            <p>
              Unique Construction blends modern technology with ecological awareness. Our turnkey bungalow structures promote localized rain harvesting, natural ventilation corridors, passive thermal cooling configurations, and low carbon concrete mixtures.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
}
