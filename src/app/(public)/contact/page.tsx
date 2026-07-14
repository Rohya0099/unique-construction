"use client";

import React, { useState } from "react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });
  const [status, setStatus] = useState<"IDLE" | "SUCCESS" | "ERROR">("IDLE");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone) {
      setStatus("ERROR");
      return;
    }

    // Save to local storage mock CRM
    const stored = localStorage.getItem("unique_construction_enquiries");
    let list = [];
    if (stored) {
      try { list = JSON.parse(stored); } catch (e) {}
    }
    const newEnq = {
      id: `enq-${Date.now()}`,
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      message: formData.message,
      status: "NEW",
      createdAt: new Date().toISOString()
    };
    list.unshift(newEnq);
    localStorage.setItem("unique_construction_enquiries", JSON.stringify(list));

    setStatus("SUCCESS");
    setFormData({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <div className="bg-white min-h-screen text-[#0F2A1D] px-6 md:px-16 py-20 max-w-7xl mx-auto selection:bg-[#C5A85A]/30">
      
      <div className="flex items-center gap-4 mb-8">
        <div className="h-[1px] w-12 bg-[#C5A85A]"></div>
        <span className="text-[10px] tracking-[0.3em] uppercase opacity-70 text-[#C5A85A] font-light">
          Get In Touch
        </span>
      </div>

      <h1 className="text-4xl md:text-5xl font-light mb-16 tracking-tight">
        Establish <span className="font-serif italic text-[#C5A85A]">Contact</span>
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
        
        {/* Information Sidebar Column */}
        <div className="lg:col-span-5 space-y-12">
          
          <div className="space-y-4">
            <h3 className="text-xs tracking-widest uppercase text-[#C5A85A] font-normal">Headquarters</h3>
            <p className="text-sm font-light leading-relaxed opacity-80">
              Unique Construction Desk <br />
              Sangli - Miraj Road, Sangli <br />
              Maharashtra, India - 416416
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-xs tracking-widest uppercase text-[#C5A85A] font-normal">Direct Communication</h3>
            <div className="space-y-2 text-sm font-light">
              <div className="flex flex-col">
                <span className="text-[9px] tracking-widest uppercase text-[#0F2A1D]/40">Kiran Patil</span>
                <a href="tel:+918459081484" className="hover:text-[#C5A85A] transition-colors">
                  +91 84590 81484
                </a>
              </div>
              <div className="flex flex-col pt-2">
                <span className="text-[9px] tracking-widest uppercase text-[#0F2A1D]/40">Inquiries Email</span>
                <a href="mailto:kiranpatil3534@gmail.com" className="hover:text-[#C5A85A] transition-colors">
                  kiranpatil3534@gmail.com
                </a>
              </div>
            </div>
          </div>

          <div className="p-6 bg-[#F7F5F0] border border-[#C5A85A]/20">
            <h4 className="text-[10px] tracking-widest uppercase text-[#0F2A1D]/80 mb-2">Office Policy</h4>
            <p className="text-xs font-light text-[#0F2A1D]/70 leading-relaxed">
              We operate standard municipal planning checks and structural drafting on a strict timeline structure. Walk-ins are accepted during standard hours.
            </p>
          </div>

        </div>

        {/* Refined Form Column */}
        <div className="lg:col-span-7">
          <form onSubmit={handleSubmit} className="space-y-8">
            
            <div className="space-y-1">
              <label className="text-[10px] tracking-widest uppercase text-[#0F2A1D]/60 block font-light">Full Name</label>
              <input 
                type="text" 
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g. Suhas Thipse" 
                className="w-full bg-transparent border-b border-[#C5A85A]/30 py-3 text-sm font-light focus:outline-none focus:border-[#0F2A1D] transition-colors placeholder:text-[#0F2A1D]/30"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] tracking-widest uppercase text-[#0F2A1D]/60 block font-light">Email Address</label>
              <input 
                type="email" 
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="e.g. suhas.thipse@outlook.com" 
                className="w-full bg-transparent border-b border-[#C5A85A]/30 py-3 text-sm font-light focus:outline-none focus:border-[#0F2A1D] transition-colors placeholder:text-[#0F2A1D]/30"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] tracking-widest uppercase text-[#0F2A1D]/60 block font-light">Phone Number</label>
              <input 
                type="tel" 
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="e.g. +91 98223 01548" 
                className="w-full bg-transparent border-b border-[#C5A85A]/30 py-3 text-sm font-light focus:outline-none focus:border-[#0F2A1D] transition-colors placeholder:text-[#0F2A1D]/30"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] tracking-widest uppercase text-[#0F2A1D]/60 block font-light">Project Scope / Message</label>
              <textarea 
                rows={3}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Describe your plot dimension, structural requirements, or estimated budget..." 
                className="w-full bg-transparent border-b border-[#C5A85A]/30 py-3 text-sm font-light focus:outline-none focus:border-[#0F2A1D] transition-colors placeholder:text-[#0F2A1D]/30 resize-none"
              />
            </div>

            {status === "SUCCESS" && (
              <p className="text-xs text-emerald-600 font-light">
                Your consultation enquiry has been recorded in our local CRM hub successfully. Kiran Patil's desk will contact you soon.
              </p>
            )}

            {status === "ERROR" && (
              <p className="text-xs text-rose-600 font-light">
                Please populate your Name, Email, and Phone so we can compute your requirements.
              </p>
            )}

            <button
              type="submit"
              className="px-8 py-3.5 bg-[#0F2A1D] text-white hover:bg-[#C5A85A] text-xs tracking-[0.25em] uppercase transition-all duration-300 rounded-xs font-light cursor-pointer"
            >
              Submit Request &rarr;
            </button>

          </form>
        </div>

      </div>

    </div>
  );
}
