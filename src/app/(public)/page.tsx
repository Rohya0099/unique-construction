import React from "react";

// Preseeded data for projects
const featuredProjects = [
  {
    id: "p1",
    title: "The Patil Villa",
    category: "Residential Turnkey",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80",
    location: "Vishrambag, Sangli",
  },
  {
    id: "p2",
    title: "Kulkarni Commercial Arcade",
    category: "Commercial & Structural",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80",
    location: "Miraj Road, Sangli",
  },
  {
    id: "p4",
    title: "The Golden Meadows",
    category: "Turnkey Bungalow",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
    location: "Wanlesswadi, Sangli",
  }
];

export default function NextJSPage() {
  return (
    <div className="bg-white min-h-screen text-[#0F2A1D] selection:bg-[#C5A85A]/30">
      
      {/* Editorial Hero Section */}
      <section className="relative min-h-[85vh] flex items-center px-6 md:px-16 py-12 bg-white">
        {/* Subtle grid elements representing the 10% Beige accent */}
        <div className="absolute inset-0 bg-[#F7F5F0]/30 pointer-events-none"></div>
        <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,transparent,transparent_20px,rgba(197,168,90,0.02)_20px,rgba(197,168,90,0.02)_21px)] pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 w-full">
          <div className="lg:col-span-8 flex flex-col gap-6">
            <div className="flex items-center gap-4">
              <div className="h-[1px] w-12 bg-[#C5A85A]"></div>
              <span className="text-[10px] tracking-[0.3em] uppercase opacity-70 text-[#C5A85A] font-light">
                Premier Architectural Excellence
              </span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-light leading-[1.1] tracking-tight">
              Unique Construction — <br />
              <span className="italic font-serif text-[#C5A85A]">Engineering Excellence</span> <br />
              Since 2018 in Sangli
            </h1>
            
            <p className="text-sm font-light leading-relaxed opacity-80 max-w-xl tracking-wide text-[#0F2A1D]/80">
              Under the visionary leadership of Kiran Patil, Unique Construction delivers high-end civil engineering solutions in Sangli, Maharashtra, blending technical precision with aesthetic refinement.
            </p>
            
            <div className="flex gap-4 mt-4">
              <a 
                href="#contact" 
                className="px-6 py-3 text-xs tracking-[0.2em] uppercase font-light border border-[#0F2A1D] hover:bg-[#0F2A1D] hover:text-white transition-all duration-300 rounded-xs"
              >
                Schedule Consultation
              </a>
              <a 
                href="#projects" 
                className="px-6 py-3 text-xs tracking-[0.2em] uppercase font-light text-[#C5A85A] hover:text-[#0F2A1D] transition-all duration-300"
              >
                View Works &rarr;
              </a>
            </div>
          </div>
          
          <div className="lg:col-span-4 relative h-[350px] hidden lg:block">
            <div className="absolute inset-0 border border-[#C5A85A]/30 translate-x-4 translate-y-4"></div>
            <div className="absolute inset-0 bg-[#0F2A1D] flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,transparent,transparent_20px,rgba(197,168,90,0.05)_20px,rgba(197,168,90,0.05)_21px)]"></div>
              <div className="z-10 text-center">
                <div className="h-16 w-16 border border-[#C5A85A]/40 rounded-full mx-auto flex items-center justify-center mb-4">
                  <div className="h-2 w-2 bg-[#C5A85A] rounded-full"></div>
                </div>
                <span className="text-[#F7F5F0] text-[9px] tracking-[0.4em] uppercase">Est. 2018</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Spacious Metrics Ribbon */}
      <section className="bg-[#F7F5F0] py-8 border-y border-[#C5A85A]/20">
        <div className="max-w-7xl mx-auto px-6 md:px-16 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col md:flex-row items-center gap-8 text-center md:text-left w-full justify-around">
            <div className="flex flex-col">
              <span className="text-2xl font-light text-[#0F2A1D]">08+ Years</span>
              <span className="text-[9px] tracking-widest uppercase opacity-60">of Precision</span>
            </div>
            <div className="w-[1px] h-8 bg-[#C5A85A]/30 hidden md:block"></div>
            <div className="flex flex-col">
              <span className="text-2xl font-light text-[#0F2A1D]">45+ Structures</span>
              <span className="text-[9px] tracking-widest uppercase opacity-60">Delivered</span>
            </div>
            <div className="w-[1px] h-8 bg-[#C5A85A]/30 hidden md:block"></div>
            <div className="flex flex-col">
              <span className="text-2xl font-light text-[#0F2A1D]">100% Quality</span>
              <span className="text-[9px] tracking-widest uppercase opacity-60">Audit Approvals</span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects Grid */}
      <section className="py-20 px-6 md:px-16 max-w-7xl mx-auto" id="projects">
        <div className="flex flex-col gap-2 mb-12">
          <span className="text-[#C5A85A] text-[10px] tracking-[0.3em] uppercase">Portfolio</span>
          <h2 className="text-3xl font-light leading-tight">Featured Landmarks</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredProjects.map((project) => (
            <div key={project.id} className="group flex flex-col gap-4">
              <div className="aspect-[3/2] w-full overflow-hidden bg-[#F7F5F0] relative border border-[#C5A85A]/20">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-[9px] tracking-widest uppercase text-[#C5A85A]">{project.category}</span>
                <h3 className="text-base font-light text-[#0F2A1D]">{project.title}</h3>
                <span className="text-xs text-[#0F2A1D]/60 font-light">{project.location}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
