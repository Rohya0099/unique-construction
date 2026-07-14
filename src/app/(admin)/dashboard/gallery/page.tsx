"use client";

import React, { useState, useEffect } from "react";
import AdminDashboardLayout from "../layout";
import FileUpload from "../../../../components/ui/FileUpload";
import OptimizedImage from "../../../../components/ui/Image";

interface GalleryItem {
  id: string;
  imageUrl: string;
  caption: string;
  category: string;
}

const defaultGallery: GalleryItem[] = [
  {
    id: "g-1",
    imageUrl: "https://images.unsplash.com/photo-1503387762458-7e52d4ef013c?auto=format&fit=crop&w=800&q=80",
    caption: "Architectural drawings and drafting table at Unique Construction's Sangli desk.",
    category: "Designs & Blueprints"
  },
  {
    id: "g-2",
    imageUrl: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=80",
    caption: "RCC column cast casting progress under strict PMC guidelines at a commercial site.",
    category: "Site Progress"
  }
];

export default function GalleryAdminPage() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [newUrl, setNewUrl] = useState("");
  const [newCaption, setNewCaption] = useState("");
  const [newCat, setNewCat] = useState("Designs & Blueprints");

  useEffect(() => {
    const stored = localStorage.getItem("unique_construction_admin_gallery");
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (parsed && parsed.length > 0) {
          setItems(parsed);
          return;
        }
      } catch (e) {}
    }
    setItems(defaultGallery);
  }, []);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUrl) return;

    const newItem: GalleryItem = {
      id: `g-${Date.now()}`,
      imageUrl: newUrl,
      caption: newCaption || "Raw construction site capture.",
      category: newCat
    };

    const updated = [newItem, ...items];
    setItems(updated);
    localStorage.setItem("unique_construction_admin_gallery", JSON.stringify(updated));

    setNewUrl("");
    setNewCaption("");
  };

  const handleDelete = (id: string) => {
    if (confirm("Confirm deleting this gallery asset?")) {
      const updated = items.filter((i) => i.id !== id);
      setItems(updated);
      localStorage.setItem("unique_construction_admin_gallery", JSON.stringify(updated));
    }
  };

  return (
    <AdminDashboardLayout>
      
      <div className="space-y-2">
        <div className="flex items-center gap-4">
          <div className="h-[1px] w-12 bg-[#C5A85A]"></div>
          <span className="text-[10px] tracking-[0.3em] uppercase text-[#C5A85A] font-light">
            Asset Repository
          </span>
        </div>
        <h1 className="text-3xl font-light tracking-tight text-[#0F2A1D]">
          Gallery <span className="font-serif italic text-[#C5A85A]">Assets</span>
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Left Form: Add Media */}
        <div className="lg:col-span-4 bg-white border border-[#C5A85A]/25 p-8 space-y-6">
          <h3 className="text-sm font-light text-[#0F2A1D] uppercase tracking-wider border-b border-[#C5A85A]/10 pb-3">
            Register Media Asset
          </h3>

          <form onSubmit={handleAdd} className="space-y-5">
            <div className="space-y-1">
              <label className="text-[9px] tracking-widest uppercase text-[#0F2A1D]/60 block font-light font-medium text-[#C5A85A] mb-1">Upload Photo Asset</label>
              <FileUpload 
                onUploadSuccess={(url) => setNewUrl(url)}
                label="Select or Drop Gallery Photo"
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between items-center">
                <label className="text-[9px] tracking-widest uppercase text-[#0F2A1D]/60 block font-light">Public Image URL</label>
                <span className="text-[8px] text-[#C5A85A] font-light italic">Auto-filled on upload</span>
              </div>
              <input 
                type="url"
                value={newUrl}
                onChange={(e) => setNewUrl(e.target.value)}
                placeholder="https://images.unsplash.com/..."
                className="w-full bg-transparent border-b border-[#C5A85A]/30 py-2 text-xs font-light focus:outline-none focus:border-[#0F2A1D] transition-colors placeholder:text-[#0F2A1D]/25"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[9px] tracking-widest uppercase text-[#0F2A1D]/60 block font-light">Asset Category</label>
              <select 
                value={newCat}
                onChange={(e) => setNewCat(e.target.value)}
                className="w-full bg-transparent border-b border-[#C5A85A]/30 py-2 text-xs font-light focus:outline-none focus:border-[#0F2A1D] transition-colors"
              >
                <option value="Designs & Blueprints">Designs & Blueprints</option>
                <option value="Site Progress">Site Progress</option>
                <option value="Finished Landmarks">Finished Landmarks</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-[9px] tracking-widest uppercase text-[#0F2A1D]/60 block font-light">Brief Caption</label>
              <input 
                type="text"
                value={newCaption}
                onChange={(e) => setNewCaption(e.target.value)}
                placeholder="e.g. Concrete slab level inspection..."
                className="w-full bg-transparent border-b border-[#C5A85A]/30 py-2 text-xs font-light focus:outline-none focus:border-[#0F2A1D] transition-colors placeholder:text-[#0F2A1D]/25"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-[#0F2A1D] hover:bg-[#C5A85A] text-white text-[10px] tracking-widest uppercase font-light transition-all duration-300"
            >
              Add Asset to Gallery &rarr;
            </button>
          </form>
        </div>

        {/* Right list: Current Assets */}
        <div className="lg:col-span-8 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {items.map((i) => (
              <div key={i.id} className="bg-white border border-[#C5A85A]/20 overflow-hidden relative group">
                <div className="aspect-square bg-[#F7F5F0] overflow-hidden relative">
                  <OptimizedImage 
                    src={i.imageUrl} 
                    alt={i.caption} 
                    fill
                  />
                </div>
                <div className="p-4 space-y-2">
                  <span className="text-[8px] font-mono tracking-widest text-[#C5A85A] uppercase block">
                    {i.category}
                  </span>
                  <p className="text-[10px] font-light leading-relaxed text-[#0F2A1D]/80 line-clamp-2">
                    {i.caption}
                  </p>
                  <div className="pt-2 border-t border-[#C5A85A]/10 flex justify-end">
                    <button
                      onClick={() => handleDelete(i.id)}
                      className="text-[9px] tracking-widest uppercase text-rose-600 hover:text-rose-800 transition-colors font-light"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </AdminDashboardLayout>
  );
}
