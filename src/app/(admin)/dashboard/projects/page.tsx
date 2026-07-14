"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import AdminDashboardLayout from "../layout";
import FileUpload from "../../../../components/ui/FileUpload";
import OptimizedImage from "../../../../components/ui/Image";

interface ProjectItem {
  id: string;
  title: string;
  description: string;
  category: string;
  location: string;
  budget: string;
  imageUrl: string;
}

const defaultProjects: ProjectItem[] = [
  {
    id: "p-1",
    title: "The Patil Villa",
    description: "A luxury 4 BHK independent concrete-frame bungalow with a cantilevered deck, custom architectural glass panels, and rainwater harvesting.",
    category: "Residential",
    location: "Vishrambag, Sangli",
    budget: "₹85 Lakhs",
    imageUrl: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "p-2",
    title: "Kulkarni Commercial Arcade",
    description: "Structural design, PMC oversight, and concrete construction of a G+3 high-density retail space with seismic-resistant shear wall structures.",
    category: "Commercial",
    location: "Miraj Road, Sangli",
    budget: "₹2.1 Cr",
    imageUrl: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "p-3",
    title: "The Golden Meadows",
    description: "An eco-friendly architectural masterpiece using AAC light-weight blocks, passive solar cooling, and fine teak wood carvings.",
    category: "Residential",
    location: "Wanlesswadi, Sangli",
    budget: "₹1.2 Cr",
    imageUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80"
  }
];

export default function ProjectsAdminPage() {
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "Residential",
    location: "",
    budget: "",
    imageUrl: ""
  });

  useEffect(() => {
    const stored = localStorage.getItem("unique_construction_portfolio");
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (parsed && parsed.length > 0) {
          setProjects(parsed);
          return;
        }
      } catch (e) {}
    }
    setProjects(defaultProjects);
  }, []);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.description) return;

    const newProject: ProjectItem = {
      id: `p-${Date.now()}`,
      title: formData.title,
      description: formData.description,
      category: formData.category,
      location: formData.location || "Sangli, Maharashtra",
      budget: formData.budget || "TBD",
      imageUrl: formData.imageUrl || "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=80"
    };

    const updated = [newProject, ...projects];
    setProjects(updated);
    localStorage.setItem("unique_construction_portfolio", JSON.stringify(updated));

    // Reset Form & Close Drawer
    setFormData({
      title: "",
      description: "",
      category: "Residential",
      location: "",
      budget: "",
      imageUrl: ""
    });
    setIsDrawerOpen(false);
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this architectural landmark record?")) {
      const updated = projects.filter((p) => p.id !== id);
      setProjects(updated);
      localStorage.setItem("unique_construction_portfolio", JSON.stringify(updated));
    }
  };

  return (
    <AdminDashboardLayout>
      
      {/* Top action header bar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-4">
            <div className="h-[1px] w-12 bg-[#C5A85A]"></div>
            <span className="text-[10px] tracking-[0.3em] uppercase text-[#C5A85A] font-light">
              Asset Register
            </span>
          </div>
          <h1 className="text-3xl font-light tracking-tight text-[#0F2A1D]">
            Portfolio <span className="font-serif italic text-[#C5A85A]">Management</span>
          </h1>
        </div>

        <button
          onClick={() => setIsDrawerOpen(true)}
          className="px-6 py-3.5 bg-[#0F2A1D] text-white hover:bg-[#C5A85A] text-xs tracking-widest uppercase transition-all duration-300 rounded-xs font-light cursor-pointer"
        >
          Add New Project &rarr;
        </button>
      </div>

      {/* Main List Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((p) => (
          <div 
            key={p.id} 
            className="bg-white border border-[#C5A85A]/20 overflow-hidden flex flex-col justify-between group"
          >
            <div>
              <div className="aspect-[3/2] w-full bg-[#F7F5F0] overflow-hidden relative border-b border-[#C5A85A]/15">
                <OptimizedImage 
                  src={p.imageUrl} 
                  alt={p.title} 
                  fill
                  className="transition-transform duration-500 group-hover:scale-102"
                />
              </div>
              
              <div className="p-6 space-y-3">
                <div className="flex justify-between items-center text-[9px] tracking-widest uppercase text-[#C5A85A]">
                  <span>{p.category}</span>
                  <span>{p.budget}</span>
                </div>
                
                <h3 className="text-base font-light text-[#0F2A1D] tracking-wide">
                  {p.title}
                </h3>
                
                <p className="text-xs font-light text-[#0F2A1D]/75 line-clamp-3 leading-relaxed">
                  {p.description}
                </p>

                <div className="text-[9px] text-[#0F2A1D]/40 font-mono">
                  Location: {p.location}
                </div>
              </div>
            </div>

            <div className="px-6 pb-6 pt-3 flex justify-end border-t border-[#C5A85A]/10 bg-[#F7F5F0]/20">
              <button
                onClick={() => handleDelete(p.id)}
                className="text-[10px] tracking-widest uppercase text-rose-600 hover:text-rose-800 transition-colors font-light"
              >
                Delete Landmark
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Overlay Slide-out Form Drawer */}
      <AnimatePresence>
        {isDrawerOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsDrawerOpen(false)}
              className="fixed inset-0 bg-[#0F2A1D] z-[100] cursor-pointer"
            />

            {/* Slideout Panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.4 }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-lg bg-white z-[101] shadow-2xl p-10 flex flex-col justify-between overflow-y-auto"
            >
              <div className="space-y-10">
                <div className="flex justify-between items-center">
                  <div className="space-y-1">
                    <span className="text-[9px] tracking-widest uppercase text-[#C5A85A] font-light">
                      Civil Blueprint Addition
                    </span>
                    <h2 className="text-xl font-light text-[#0F2A1D] tracking-tight">
                      New Landmark <span className="font-serif italic text-[#C5A85A]">Schema</span>
                    </h2>
                  </div>
                  <button 
                    onClick={() => setIsDrawerOpen(false)}
                    className="text-[10px] tracking-widest uppercase text-[#0F2A1D]/50 hover:text-[#0F2A1D] transition-colors font-light"
                  >
                    Close
                  </button>
                </div>

                <form onSubmit={handleCreate} id="new-project-form" className="space-y-6">
                  <div className="space-y-1">
                    <label className="text-[10px] tracking-widest uppercase text-[#0F2A1D]/60 block font-light">Project Title</label>
                    <input 
                      type="text"
                      required
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      placeholder="e.g. Shirgaon Complex"
                      className="w-full bg-transparent border-b border-[#C5A85A]/30 py-2.5 text-xs font-light text-[#0F2A1D] focus:outline-none focus:border-[#0F2A1D] transition-colors placeholder:text-[#0F2A1D]/25"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] tracking-widest uppercase text-[#0F2A1D]/60 block font-light">Landmark Description</label>
                    <textarea 
                      rows={3}
                      required
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      placeholder="Describe architectural scope and materials utilized..."
                      className="w-full bg-transparent border-b border-[#C5A85A]/30 py-2.5 text-xs font-light text-[#0F2A1D] focus:outline-none focus:border-[#0F2A1D] transition-colors placeholder:text-[#0F2A1D]/25 resize-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-1">
                      <label className="text-[10px] tracking-widest uppercase text-[#0F2A1D]/60 block font-light">Category</label>
                      <select
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        className="w-full bg-transparent border-b border-[#C5A85A]/30 py-2.5 text-xs font-light text-[#0F2A1D] focus:outline-none focus:border-[#0F2A1D] transition-colors"
                      >
                        <option value="Residential">Residential</option>
                        <option value="Commercial">Commercial</option>
                        <option value="Ongoing">Ongoing</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] tracking-widest uppercase text-[#0F2A1D]/60 block font-light">Financial Budget</label>
                      <input 
                        type="text"
                        value={formData.budget}
                        onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                        placeholder="e.g. ₹95 Lakhs"
                        className="w-full bg-transparent border-b border-[#C5A85A]/30 py-2.5 text-xs font-light text-[#0F2A1D] focus:outline-none focus:border-[#0F2A1D] transition-colors placeholder:text-[#0F2A1D]/25"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] tracking-widest uppercase text-[#0F2A1D]/60 block font-light">Municipal Location</label>
                    <input 
                      type="text"
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      placeholder="e.g. South Shivaji Nagar, Sangli"
                      className="w-full bg-transparent border-b border-[#C5A85A]/30 py-2.5 text-xs font-light text-[#0F2A1D] focus:outline-none focus:border-[#0F2A1D] transition-colors placeholder:text-[#0F2A1D]/25"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] tracking-widest uppercase text-[#0F2A1D]/60 block font-light font-medium text-[#C5A85A] mb-1">Upload Landmark Image</label>
                    <FileUpload 
                      onUploadSuccess={(url) => setFormData({ ...formData, imageUrl: url })}
                      label="Select or Drop Landmark Photo"
                    />
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between items-center">
                      <label className="text-[10px] tracking-widest uppercase text-[#0F2A1D]/60 block font-light">Image Resource URL</label>
                      <span className="text-[9px] text-[#C5A85A] font-light italic">Auto-filled on upload</span>
                    </div>
                    <input 
                      type="url"
                      value={formData.imageUrl}
                      onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                      placeholder="https://images.unsplash.com/..."
                      className="w-full bg-transparent border-b border-[#C5A85A]/30 py-2.5 text-xs font-light text-[#0F2A1D] focus:outline-none focus:border-[#0F2A1D] transition-colors placeholder:text-[#0F2A1D]/25"
                    />
                  </div>
                </form>
              </div>

              <div className="pt-10 flex gap-4">
                <button
                  type="button"
                  onClick={() => setIsDrawerOpen(false)}
                  className="flex-1 py-3.5 border border-[#0F2A1D]/20 hover:border-[#0F2A1D] text-[#0F2A1D] text-xs tracking-widest uppercase font-light transition-all duration-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  form="new-project-form"
                  className="flex-1 py-3.5 bg-[#0F2A1D] hover:bg-[#C5A85A] text-white text-xs tracking-widest uppercase font-light transition-all duration-300"
                >
                  Publish Landmark
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

    </AdminDashboardLayout>
  );
}
