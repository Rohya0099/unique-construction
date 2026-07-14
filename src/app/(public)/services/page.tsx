import React from "react";

const servicesList = [
  {
    id: "s1",
    num: "01",
    title: "Residential Turnkey Construction",
    desc: "Comprehensive engineering execution of ultra-luxury independent bungalows, handling foundation works, brick masonry, plastering, plumbing layouts, and bespoke visual styling."
  },
  {
    id: "s2",
    num: "02",
    title: "Commercial Infrastructure",
    desc: "Rigorous planning and concrete-frame execution of mid-rise retail complexes, commercial arcades, and durable transport columns with maximum traffic capacity ratings."
  },
  {
    id: "s3",
    num: "03",
    title: "Structural Design & RCC Drafting",
    desc: "Creating precise structural blueprints, earthquake-resistant column layouts, and high-quality structural models using AutoCAD and modern STAAD Pro computational environments."
  },
  {
    id: "s4",
    num: "04",
    title: "Project Management Consultancy",
    desc: "Ensuring timeline precision through strict site-level quality control, rigorous material auditing checklists, budget optimization metrics, and safety compliance audits."
  },
  {
    id: "s5",
    num: "05",
    title: "Technical Consultations",
    desc: "Providing professional structural safety analysis, official building stability certificates, accurate BOQ (Bill of Quantities) drafts, and bank valuation reports."
  }
];

export default function ServicesPage() {
  return (
    <div className="bg-white min-h-screen text-[#0F2A1D] px-6 md:px-16 py-20 max-w-7xl mx-auto selection:bg-[#C5A85A]/30">
      
      <div className="flex items-center gap-4 mb-8">
        <div className="h-[1px] w-12 bg-[#C5A85A]"></div>
        <span className="text-[10px] tracking-[0.3em] uppercase opacity-70 text-[#C5A85A] font-light">
          Engineering Capabilities
        </span>
      </div>

      <h1 className="text-4xl md:text-5xl font-light mb-16 tracking-tight">
        Comprehensive <span className="font-serif italic text-[#C5A85A]">Civil Suite</span>
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {servicesList.map((service) => (
          <div 
            key={service.id} 
            className="border-l border-[#C5A85A]/35 pl-6 py-6 flex flex-col justify-between bg-[#F7F5F0]/20 hover:bg-[#F7F5F0]/50 transition-colors duration-300"
          >
            <div>
              {/* Single-line thin gold icon wrapper / number */}
              <div className="h-8 w-8 border border-[#C5A85A]/30 flex items-center justify-center mb-6 text-[10px] text-[#C5A85A] font-mono">
                {service.num}
              </div>
              
              <h3 className="text-base font-light text-[#0F2A1D] tracking-wide mb-3">
                {service.title}
              </h3>
              
              <p className="text-xs text-[#0F2A1D]/70 font-light leading-relaxed">
                {service.desc}
              </p>
            </div>
            
            <div className="text-[9px] tracking-widest text-[#C5A85A] uppercase mt-8">
              Unique Construction &bull; Sangli
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
