"use client";

import React, { useState, useEffect } from "react";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import PortfolioGrid from "./components/PortfolioGrid";
import EnquiryForm from "./components/EnquiryForm";
import AdminConsole from "./components/AdminConsole";
import Image from "./components/ui/Image";
import { Project, ServiceItem, GalleryItem, Enquiry, EnquiryStatus } from "./types";
import { 
  Compass, 
  Building, 
  HardHat, 
  Calculator, 
  Check, 
  ArrowDown, 
  MapPin, 
  Mail, 
  Phone, 
  Award, 
  CheckCircle,
  FileCode,
  ShieldCheck,
  Inbox
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// 1. HARDCODED PRE-SEEDS & CLIENT METADATA
const clientMetadata = {
  engineerName: "Kiran Patil",
  title: "Civil Engineer",
  companyName: "Unique Construction",
  location: "Sangli, Maharashtra",
  established: 2018,
  contactEmail: "kiranpatil3534@gmail.com",
  contactPhone: "+91 8459081484"
};

const preseededServices: ServiceItem[] = [
  {
    id: "s1",
    title: "Structural Design & Analysis",
    description: "Creating premium, earthquake-resistant RCC structural layouts, shear wall position drafts, and advanced soil mechanics calculations tailored to Sangli's diverse black cotton and hard rock soils.",
    iconName: "Compass"
  },
  {
    id: "s2",
    title: "Turnkey Residential Construction",
    description: "End-to-end luxury bungalow development. From deep foundation excavation, footing reinforcements, RCC frame casting to ultra-smooth wall plastering and bespoke premium beiges visual finishes.",
    iconName: "Building"
  },
  {
    id: "s3",
    title: "Project Management Consultancy (PMC)",
    description: "Ensuring uncompromising quality control. Direct labor oversight, strict raw material test verifications, checklist-backed safety audits, and absolute schedule timeline completions.",
    iconName: "HardHat"
  },
  {
    id: "s4",
    title: "Estimation & Valuation Reports",
    description: "Professional BOQ (Bill of Quantities) generation, municipal plan estimations, building stability certifications, and official bank valuation clearance reports for seamless development loans.",
    iconName: "Calculator"
  }
];

const preseededProjects: Project[] = [
  {
    id: "p1",
    title: "The Patil Villa (Residential Turnkey)",
    description: "A luxury 4 BHK independent concrete-frame bungalow with a cantilevered deck, custom architectural glass panels, and rainwater harvesting.",
    category: "Residential",
    images: ["https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80"],
    location: "Vishrambag, Sangli",
    budget: "₹85 Lakhs",
    completionDate: "Nov 2024",
    status: "COMPLETED",
    featured: true
  },
  {
    id: "p2",
    title: "Kulkarni Commercial Arcade (PMC & Structural)",
    description: "Structural design, PMC oversight, and concrete construction of a G+3 high-density retail space with seismic-resistant shear wall structures.",
    category: "Commercial",
    images: ["https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80"],
    location: "Miraj Road, Sangli",
    budget: "₹2.1 Cr",
    completionDate: "May 2025",
    status: "COMPLETED",
    featured: true
  },
  {
    id: "p3",
    title: "Sangli Highway Viaduct Column (Infrastructure)",
    description: "Bridge design consultation, soil mechanics analysis, foundation piling, and pre-stressed concrete slab implementation for safety bypass.",
    category: "Infrastructure",
    images: ["https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=80"],
    location: "Sangli Bypass, MH",
    budget: "₹4.5 Cr",
    completionDate: "Mar 2027",
    status: "UNDER_CONSTRUCTION",
    featured: false
  },
  {
    id: "p4",
    title: "The Golden Meadows (Turnkey Bungalow)",
    description: "An eco-friendly architectural masterpiece using AAC light-weight blocks, passive solar cooling, and fine teak wood carvings.",
    category: "Residential",
    images: ["https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80"],
    location: "Wanlesswadi, Sangli",
    budget: "₹1.2 Cr",
    completionDate: "Jan 2026",
    status: "COMPLETED",
    featured: true
  }
];

const preseededGallery: GalleryItem[] = [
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

const preseededEnquiries: Enquiry[] = [
  {
    id: "enq-1",
    name: "Suhas Thipse",
    email: "suhas.thipse@outlook.com",
    phone: "9822301548",
    message: "Planning to start construction of a G+1 independent villa in Kupwad, Sangli. Total built area is around 2500 sq.ft. Need details on turnkey construction schedules and RCC steel grades used.",
    status: "NEW",
    createdAt: "2026-07-08T10:30:00.000Z"
  },
  {
    id: "enq-2",
    name: "Meenakshi Kadam",
    email: "meena.kadam@gmail.com",
    phone: "8888014521",
    message: "Need a structural certificate and certified estimation report for a bank loan valuation of a G+2 building in Sangli. Please send quotation details for the inspection.",
    status: "CONTACTED",
    createdAt: "2026-07-09T14:15:00.000Z"
  }
];

export default function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [galleryFilter, setGalleryFilter] = useState<"All" | "Designs & Blueprints" | "Site Progress" | "Finished Landmarks">("All");

  // Load and save enquiries from localStorage for durable data persistence
  useEffect(() => {
    const stored = localStorage.getItem("unique_construction_enquiries");
    if (stored) {
      try {
        setEnquiries(JSON.parse(stored));
      } catch (err) {
        setEnquiries(preseededEnquiries);
      }
    } else {
      setEnquiries(preseededEnquiries);
      localStorage.setItem("unique_construction_enquiries", JSON.stringify(preseededEnquiries));
    }
  }, []);

  // Scroll Spy Observer to automatically set active navbar section on scroll
  useEffect(() => {
    const sections = ["home", "about", "services", "projects", "gallery", "enquire"];
    const activeMapping: Record<string, string> = {
      home: "home",
      about: "home", // Map about biography section to home link
      services: "services",
      projects: "projects",
      gallery: "gallery",
      enquire: "home" // Map enquire section to home or let it clear
    };

    const observers = sections.map((id) => {
      const el = document.getElementById(id);
      if (!el) return null;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            const mappedSection = activeMapping[id];
            if (mappedSection) {
              setActiveSection(mappedSection);
            }
          }
        },
        {
          rootMargin: "-30% 0px -50% 0px", // Trigger when section occupies center part of viewport
        }
      );
      observer.observe(el);
      return { observer, el };
    });

    return () => {
      observers.forEach((obs) => {
        if (obs) obs.observer.unobserve(obs.el);
      });
    };
  }, []);

  const saveEnquiriesToStorage = (newEnquiries: Enquiry[]) => {
    setEnquiries(newEnquiries);
    localStorage.setItem("unique_construction_enquiries", JSON.stringify(newEnquiries));
  };

  const handleAddEnquiry = async (enqData: Omit<Enquiry, "id" | "status" | "createdAt">) => {
    const newEnq: Enquiry = {
      ...enqData,
      id: `enq-${Date.now()}`,
      status: "NEW",
      createdAt: new Date().toISOString()
    };
    const updated = [newEnq, ...enquiries];
    saveEnquiriesToStorage(updated);

    // Asynchronously call the API endpoint in production context
    try {
      await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(enqData),
      });
    } catch (apiError) {
      console.warn("API submission bypassed or running in offline client mode:", apiError);
    }
  };

  const handleUpdateEnquiryStatus = (id: string, status: EnquiryStatus) => {
    const updated = enquiries.map((item) =>
      item.id === id ? { ...item, status, updatedAt: new Date().toISOString() } : item
    );
    saveEnquiriesToStorage(updated);
  };

  const handleDeleteEnquiry = (id: string) => {
    const updated = enquiries.filter((item) => item.id !== id);
    saveEnquiriesToStorage(updated);
  };

  // Handles navigation from Navbar clicks and footer links
  const handleNavigation = (sectionId: string) => {
    setActiveSection(sectionId);
    
    // Toggle Admin drawer based on special button
    if (sectionId === "admin-drawer") {
      setIsAdminOpen(!isAdminOpen);
      return;
    }

    const element = document.getElementById(sectionId);
    if (element) {
      // Offset scroll for sticky navbar
      const yOffset = -80; 
      const y = element.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  // Maps Lucide React Icons
  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case "Compass":
        return <Compass className="w-6 h-6 text-brand-gold shrink-0 stroke-[1.2]" />;
      case "Building":
        return <Building className="w-6 h-6 text-brand-gold shrink-0 stroke-[1.2]" />;
      case "HardHat":
        return <HardHat className="w-6 h-6 text-brand-gold shrink-0 stroke-[1.2]" />;
      case "Calculator":
        return <Calculator className="w-6 h-6 text-brand-gold shrink-0 stroke-[1.2]" />;
      default:
        return <Compass className="w-6 h-6 text-brand-gold shrink-0 stroke-[1.2]" />;
    }
  };

  const filteredGallery = preseededGallery.filter(
    (item) => galleryFilter === "All" || item.category === galleryFilter
  );

  return (
    <div className="min-h-screen bg-white text-architectural-charcoal font-sans selection:bg-[#C5A85A]/20 selection:text-[#0F2A1D]">
      
      {/* Sticky header */}
      <Navbar activeSection={activeSection} onNavigate={handleNavigation} />

      {/* 2. HERO / ANCHOR STAGE */}
      <section id="home" className="relative min-h-screen flex items-center justify-center bg-[#0F2A1D] overflow-hidden py-24">
        {/* Background Subtle Lines Grid & Grain Overlay */}
        <div className="absolute inset-0 bg-museum-grain opacity-10"></div>
        <div className="absolute inset-0 bg-blueprint-lines opacity-[0.06]"></div>
        
        {/* Giant architectural faded title */}
        <div className="absolute top-[20%] left-1/2 -translate-x-1/2 select-none pointer-events-none opacity-[0.02]">
          <span className="font-mono text-[10vw] font-light tracking-[0.4em] text-white uppercase block">
            CIVIL
          </span>
        </div>

        {/* Ambient forest green layout highlights */}
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] bg-[#C5A85A]/10 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="absolute -bottom-[20%] -right-[10%] w-[50%] h-[50%] bg-[#0F2A1D]/30 rounded-full blur-[120px] pointer-events-none"></div>

        {/* Hero Content Area */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full text-center">
          
          {/* Elite badge */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-4 mb-8"
          >
            <div className="h-[0.5px] w-12 bg-[#C5A85A]/55"></div>
            <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-[#C5A85A]">
              Premier Architectural Excellence
            </span>
            <div className="h-[0.5px] w-12 bg-[#C5A85A]/55"></div>
          </motion.div>

          {/* Master Display Heading */}
          <div className="space-y-6 max-w-5xl mx-auto mb-10">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-3xl md:text-5xl lg:text-6xl text-white font-light leading-[1.1] tracking-tight uppercase"
            >
              Engineering the <span className="italic font-serif text-[#C5A85A] lowercase tracking-normal">Future</span> of Modern Infrastructure.
            </motion.h1>
            
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="w-16 h-[0.5px] bg-[#C5A85A]/60 mx-auto"
            />

            <motion.p 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xs md:text-sm text-white/70 font-light tracking-architectural uppercase max-w-xl mx-auto leading-relaxed"
            >
              Structural Integrity. Impeccable Craft. 
              <br />
              Under the visionary leadership of <span className="text-[#C5A85A]">Kiran Patil</span> (Civil Engineer)
            </motion.p>
          </div>

          {/* Quick Metrics display */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid grid-cols-3 max-w-md mx-auto gap-4 py-6 border-y border-white/10 mb-10 text-white/80"
          >
            <div>
              <p className="text-lg font-light tracking-wide text-[#C5A85A]">2018</p>
              <p className="text-[8px] font-mono tracking-widest uppercase text-white/50 mt-1">ESTABLISHED</p>
            </div>
            <div>
              <p className="text-lg font-light tracking-wide text-[#C5A85A]">Sangli</p>
              <p className="text-[8px] font-mono tracking-widest uppercase text-white/50 mt-1">HEADQUARTERS</p>
            </div>
            <div>
              <p className="text-lg font-light tracking-wide text-[#C5A85A]">G+3</p>
              <p className="text-[8px] font-mono tracking-widest uppercase text-white/50 mt-1">MAX HEIGHT CAP</p>
            </div>
          </motion.div>

          {/* Call to Actions */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button
              onClick={() => handleNavigation("projects")}
              className="w-full sm:w-auto bg-[#C5A85A] text-[#0F2A1D] hover:bg-white hover:text-[#0F2A1D] px-8 py-3.5 text-[10px] font-light tracking-[0.25em] uppercase transition-all duration-300 rounded-sm shadow-md cursor-pointer"
            >
              View Portfolio
            </button>
            <button
              onClick={() => handleNavigation("enquire")}
              className="w-full sm:w-auto border-[0.5px] border-[#C5A85A]/60 text-white hover:border-white px-8 py-3.5 text-[10px] font-light tracking-[0.25em] uppercase transition-all duration-300 rounded-sm cursor-pointer"
            >
              Site Estimation
            </button>
          </motion.div>

          {/* Downward Anchor Arrow */}
          <motion.button 
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            onClick={() => handleNavigation("about")}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[#C5A85A]/60 hover:text-[#C5A85A] cursor-pointer focus:outline-none"
          >
            <ArrowDown className="w-5 h-5 stroke-[1.2]" />
          </motion.button>

        </div>
      </section>

      {/* 3. FOUNDER PROFILE / BIOGRAPHY */}
      <section id="about" className="py-24 bg-[#F7F5F0] border-y border-[#C5A85A]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Visual Portrait Container */}
            <div className="lg:col-span-5 relative">
              {/* Golden frame background offset */}
              <div className="absolute -top-4 -left-4 w-full h-full border-[0.5px] border-[#C5A85A]/40 rounded-sm pointer-events-none"></div>
              <div className="absolute -top-4 -left-4 w-full h-full bg-blueprint-lines opacity-[0.06] rounded-sm pointer-events-none"></div>
              
              <div className="aspect-[3/4] bg-[#0F2A1D] overflow-hidden border border-[#0F2A1D]/20 rounded-sm shadow-luxury-elevation relative z-10">
                <Image
                  src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80"
                  alt="Unique Construction Site Progress"
                  fill
                  referrerPolicy="no-referrer"
                  className="grayscale opacity-95 hover:grayscale-0 transition-all duration-700 ease-out"
                />
                
                {/* Visual watermark overlay */}
                <div className="absolute bottom-6 left-6 right-6 bg-[#0F2A1D]/95 border border-[#C5A85A]/30 p-5 rounded-xs backdrop-blur-xs text-white">
                  <p className="text-[9px] font-mono tracking-widest text-[#C5A85A] uppercase mb-1">CHIEF EXECUTIVE</p>
                  <p className="text-xs tracking-wide font-normal text-white">Kiran Patil</p>
                  <p className="text-[9px] text-white/60 tracking-wider mt-1">L.C.E | Civil Engineer & Contractor</p>
                </div>
              </div>
            </div>

            {/* Narrative Editorial Copy */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C5A85A]"></span>
                <span className="text-[10px] text-[#C5A85A] font-light tracking-[0.3em] uppercase">
                  Civil Leadership Biography
                </span>
              </div>
              
              <h2 className="text-2xl md:text-4xl text-[#0F2A1D] font-normal tracking-wide leading-tight">
                Engineering Durability & Structural Purity
              </h2>

              <p className="text-sm font-light tracking-normal text-[#0F2A1D]/90 leading-relaxed">
                Established in <strong>2018</strong> by licensed Civil Engineer <strong>Kiran Patil</strong>, Unique Construction has emerged as a premium contracting and consulting firm in Sangli, Maharashtra. Our structural design philosophy revolves around clean structural geometry, exact soil-load distributions, and uncompromising structural stability.
              </p>

              <p className="text-sm font-light tracking-normal text-[#0F2A1D]/90 leading-relaxed">
                We believe that civil engineering is more than laying concrete frames—it is the creation of permanent landmarks that safeguard human lives and enrich family lineages. Leveraging modern structural drawing software (STAAD Pro, AutoCAD) alongside direct turnkey execution teams, we eliminate middle-man translation delays, delivering on-budget and with unmatched aesthetic polish.
              </p>

              {/* Founder quote */}
              <div className="border-l-[1.5px] border-[#C5A85A] pl-6 py-1 my-8">
                <p className="text-sm text-[#0F2A1D] italic leading-relaxed font-normal">
                  "Every foundation pile we cast under Sangli's black soil is reinforced with an engineer's pledge of absolute safety and aesthetic alignment. We do not compromise on cement grades or steel reinforcement specs."
                </p>
                <span className="text-[10px] text-[#C5A85A] tracking-widest uppercase block mt-2.5 font-mono">
                  — Kiran Patil, founder
                </span>
              </div>

              {/* Bullet milestones */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#C5A85A]/20">
                <div className="flex items-start gap-3">
                  <Award className="w-4.5 h-4.5 text-[#C5A85A] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-[#0F2A1D] text-xs tracking-wider uppercase font-normal mb-1">
                      Licensed Standard
                    </h4>
                    <p className="text-[11px] text-[#0F2A1D]/90 font-light leading-normal">
                      Full government licensing and civil certification credentials.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-4.5 h-4.5 text-[#C5A85A] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-[#0F2A1D] text-xs tracking-wider uppercase font-normal mb-1">
                      7+ Years Performance
                    </h4>
                    <p className="text-[11px] text-[#0F2A1D]/90 font-light leading-normal">
                      Active site deliveries in Sangli, Miraj, and Kolhapur since 2018.
                    </p>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* 4. SERVICES / CAPABILITIES SECTION */}
      <section id="services" className="py-24 bg-white border-y border-[#C5A85A]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="max-w-2xl mb-16">
            <div className="flex items-center gap-2 mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C5A85A]"></span>
              <span className="text-[10px] text-[#C5A85A] font-light tracking-[0.3em] uppercase">
                Core Capabilities
              </span>
            </div>
            <h2 className="text-2xl md:text-4xl text-[#0F2A1D] font-normal tracking-wide mb-4">
              Comprehensive Civil Engineering Suite
            </h2>
            <p className="text-sm font-light tracking-normal text-[#0F2A1D]/90 leading-relaxed">
              From the initial foundation design to the ultimate keys hand-off, Unique Construction executes every project phase with strict adherence to the Indian Bureau of Standards (B.I.S) guidelines.
            </p>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {preseededServices.map((service) => (
              <div 
                key={service.id}
                className="bg-[#F7F5F0] border border-[#C5A85A]/30 rounded-sm p-6 hover:border-[#C5A85A] hover:bg-white hover:shadow-luxury-elevation transition-all duration-300 group flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 border border-[#C5A85A]/20 flex items-center justify-center rounded-sm bg-white text-[#C5A85A] group-hover:bg-[#0F2A1D] group-hover:text-[#C5A85A] transition-colors duration-300 mb-6 shadow-sm">
                    {renderIcon(service.iconName)}
                  </div>
                  
                  <h3 className="text-[#0F2A1D] font-normal text-base tracking-wide leading-snug mb-3 group-hover:text-[#C5A85A] transition-colors">
                    {service.title}
                  </h3>
                  
                  <p className="text-xs text-[#0F2A1D]/90 font-light tracking-normal leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-[#C5A85A]/10 flex items-center justify-between text-[10px] font-mono text-[#C5A85A] tracking-widest uppercase">
                  <span>Unique Civil</span>
                  <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 5. PORTFOLIO GRID SHOWCASE */}
      <PortfolioGrid projects={preseededProjects} />

      {/* 6. MEDIA GALLERY SECTION */}
      <section id="gallery" className="py-24 bg-white border-y border-[#C5A85A]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header and Filter */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-xl">
              <div className="flex items-center gap-2 mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C5A85A]"></span>
                <span className="text-[10px] text-[#C5A85A] font-light tracking-[0.3em] uppercase">
                  Structural Media Desk
                </span>
              </div>
              <h2 className="text-2xl md:text-4xl text-[#0F2A1D] font-normal tracking-wide mb-4">
                Raw Construction Chronicles
              </h2>
              <p className="text-sm font-light tracking-normal text-[#0F2A1D]/90 leading-relaxed">
                Browse our real-time site snapshots, conceptual blue drawings, and finished high-end residential milestones in the Sangli district.
              </p>
            </div>

            {/* Gallery Filters */}
            <div className="flex flex-wrap items-center gap-1.5 bg-[#F7F5F0] p-1 border border-[#C5A85A]/30 rounded-sm shrink-0">
              {["All", "Designs & Blueprints", "Site Progress", "Finished Landmarks"].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setGalleryFilter(cat as any)}
                  className={`px-3 py-1.5 text-[9px] font-light tracking-widest uppercase transition-all duration-300 rounded-xs cursor-pointer ${
                    galleryFilter === cat
                      ? "bg-[#0F2A1D] text-white"
                      : "text-[#0F2A1D]/70 hover:text-[#0F2A1D] hover:bg-white"
                  }`}
                >
                  {cat.split(" ")[0]}
                </button>
              ))}
            </div>
          </div>

          {/* Gallery Visual Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredGallery.map((item, idx) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  key={item.id}
                  className="group relative aspect-square overflow-hidden bg-[#0F2A1D] border border-[#C5A85A]/30 rounded-sm shadow-sm cursor-crosshair"
                >
                  <Image
                    src={item.imageUrl}
                    alt={item.caption}
                    fill
                    referrerPolicy="no-referrer"
                    className="grayscale opacity-90 group-hover:scale-105 group-hover:grayscale-0 transition-all duration-500 ease-out"
                  />
                  
                  {/* Visual Frame Border on Hover */}
                  <div className="absolute inset-4 border border-[#C5A85A]/0 group-hover:border-[#C5A85A]/30 rounded-xs transition-all duration-300 pointer-events-none"></div>

                  {/* Caption Card Overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-[#0F2A1D]/90 to-[#0F2A1D]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-white">
                    <span className="text-[8px] font-mono tracking-widest text-[#C5A85A] uppercase block mb-1">
                      {item.category}
                    </span>
                    <p className="text-[10px] font-light leading-relaxed text-white">
                      {item.caption}
                    </p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

        </div>
      </section>

      {/* 8. DYNAMIC ADMINISTRATIVE CRM INBOX ACCESS BAR */}
      <section className="py-12 bg-[#0F2A1D] text-white border-b border-[#C5A85A]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-sm border border-[#C5A85A]/40 flex items-center justify-center bg-white/5 text-[#C5A85A] shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-light tracking-widest uppercase mb-1">
                Admin Console Sandbox
              </h3>
              <p className="text-[10px] text-white/50 tracking-wide font-light">
                Toggle the live CRM inbox workspace to review and modify client enquiries in real-time.
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsAdminOpen(!isAdminOpen)}
            className="w-full md:w-auto text-center border-[0.5px] border-[#C5A85A] hover:border-white text-[#C5A85A] hover:text-white px-6 py-3 text-[10px] font-light tracking-widest uppercase transition-all rounded-xs cursor-pointer"
          >
            {isAdminOpen ? "Hide Admin Console" : "Open CRM Enquiry Console"}
          </button>
        </div>

        {/* Animated CRM Console Display */}
        <AnimatePresence>
          {isAdminOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-[#C5A85A]/20 bg-white text-architectural-charcoal rounded-sm mt-6">
                <AdminConsole 
                  enquiries={enquiries}
                  onUpdateStatus={handleUpdateEnquiryStatus}
                  onDeleteEnquiry={handleDeleteEnquiry}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* 9. VALIDATED FORM WITH METRIC COST ESTIMATORS */}
      <EnquiryForm onSubmit={handleAddEnquiry} />

      {/* 10. REFINED FOOTER */}
      <Footer onNavigate={handleNavigation} />

    </div>
  );
}
