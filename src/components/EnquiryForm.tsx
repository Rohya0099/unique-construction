"use client";

import React, { useState, useEffect } from "react";
import { User, Mail, Phone, MessageSquare, Compass, Send, CheckCircle2, Calculator, Info } from "lucide-react";
import { Enquiry } from "../types";

interface EnquiryFormProps {
  onSubmit: (enquiry: Omit<Enquiry, "id" | "status" | "createdAt">) => void;
}

export default function EnquiryForm({ onSubmit }: EnquiryFormProps) {
  // Form States
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  
  // Interactive Estimator States
  const [projectType, setProjectType] = useState<"residential" | "commercial" | "consulting">("residential");
  const [areaSqFt, setAreaSqFt] = useState<number>(1500);
  const [constructionQuality, setConstructionQuality] = useState<"standard" | "premium" | "ultra">("premium");
  const [estimatedCost, setEstimatedCost] = useState({ min: 0, max: 0 });

  // Statuses
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Recalculate estimated construction cost in INR
  useEffect(() => {
    let ratePerSqFt = 1600; // Base standard cost in Sangli/MH
    
    if (projectType === "commercial") ratePerSqFt = 2000;
    if (projectType === "consulting") ratePerSqFt = 150; // PMC or structural analysis consulting fee

    if (projectType !== "consulting") {
      if (constructionQuality === "premium") ratePerSqFt *= 1.25; // Premium beiges, luxury frames
      if (constructionQuality === "ultra") ratePerSqFt *= 1.6; // Heavy architectural customized cantilevers
    } else {
      // Consultancy flat scale per sq ft
      if (constructionQuality === "premium") ratePerSqFt *= 1.2;
      if (constructionQuality === "ultra") ratePerSqFt *= 1.5;
    }

    const minTotal = Math.round(areaSqFt * ratePerSqFt);
    const maxTotal = Math.round(areaSqFt * ratePerSqFt * 1.12); // 12% standard material buffer

    setEstimatedCost({ min: minTotal, max: maxTotal });
  }, [projectType, areaSqFt, constructionQuality]);

  // Format money to Indian format (INR)
  const formatINR = (num: number) => {
    if (num >= 10000000) {
      return `₹${(num / 10000000).toFixed(2)} Cr`;
    }
    if (num >= 100000) {
      return `₹${(num / 100000).toFixed(2)} Lakhs`;
    }
    return `₹${num.toLocaleString("en-IN")}`;
  };

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};

    if (!name.trim()) {
      newErrors.name = "Architectural files require client name.";
    }

    if (!email.trim()) {
      newErrors.email = "An email is required for communication.";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Invalid email format.";
    }

    const cleanPhone = phone.replace(/[^0-9]/g, "");
    if (!phone.trim()) {
      newErrors.phone = "Mobile contact is required.";
    } else if (cleanPhone.length < 10) {
      newErrors.phone = "Please enter a valid 10-digit mobile number.";
    }

    if (!message.trim()) {
      newErrors.message = "A brief description of your site requirements is required.";
    } else if (message.trim().length < 10) {
      newErrors.message = "Please write a more descriptive site requirement (minimum 10 characters).";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (validateForm()) {
      // Append calculated cost details to message for admin convenience
      const detailedMessage = `${message}\n\n[Civil Estimator Summary]\nProject Type: ${projectType.toUpperCase()}\nArea Size: ${areaSqFt} Sq.Ft.\nQuality Grade: ${constructionQuality.toUpperCase()}\nEstimated Budget Range: ${formatINR(estimatedCost.min)} - ${formatINR(estimatedCost.max)}`;

      onSubmit({
        name,
        email,
        phone,
        message: detailedMessage,
      });

      setIsSubmitted(true);
      // Reset form fields
      setName("");
      setEmail("");
      setPhone("");
      setMessage("");
      setErrors({});
    }
  };

  const handleApplyEstimate = () => {
    const typeLabel = projectType === "residential" ? "Bungalow build" : projectType === "commercial" ? "Commercial arcade" : "Structural consultancy";
    const qualityLabel = constructionQuality === "standard" ? "Standard Grade" : constructionQuality === "premium" ? "High-end Premium" : "Ultra Luxury";
    
    setMessage(
      `Planning an elite ${typeLabel} of approximately ${areaSqFt} Sq.Ft. utilizing ${qualityLabel} materials. Please schedule a structural drawing review.`
    );
  };

  return (
    <section id="enquire" className="py-24 bg-white border-t border-[#C5A85A]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Grid */}
        <div className="max-w-2xl mb-16">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C5A85A]"></span>
            <span className="text-[10px] text-[#C5A85A] font-light tracking-[0.3em] uppercase">
              Schedule Consultation
            </span>
          </div>
          <h2 className="text-2xl md:text-4xl text-[#0F2A1D] font-normal tracking-wide mb-4">
            Initiate Your Engineering Blueprint
          </h2>
          <p className="text-sm font-light tracking-normal text-[#0F2A1D]/90 leading-relaxed">
            Whether you want to build a premium turnkey bungalow, a commercial arcade, or require structural design validations, submit your site specifications below. Chief Civil Engineer Kiran Patil will review and contact you within 24 hours.
          </p>
        </div>

        {/* Dynamic Split Screen: Estimator and Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Column: Civil Cost Estimator */}
          <div className="lg:col-span-5 bg-[#F7F5F0] border border-[#C5A85A]/30 rounded-sm p-6 md:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2.5 border-b border-[#C5A85A]/20 pb-4 mb-6">
                <Calculator className="w-4.5 h-4.5 text-[#C5A85A]" />
                <h3 className="text-[#0F2A1D] text-xs tracking-wider uppercase font-normal">
                  Structural Cost Estimator
                </h3>
              </div>

              {/* 1. Project Selector */}
              <div className="space-y-4 mb-6">
                <label className="text-[10px] text-[#C5A85A] font-light tracking-widest uppercase block">
                  1. Structural Classification
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: "residential", label: "Residential" },
                    { id: "commercial", label: "Commercial" },
                    { id: "consulting", label: "PMC Desk" },
                  ].map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setProjectType(t.id as any)}
                      className={`py-2 text-[9px] font-light tracking-wider uppercase rounded-xs border transition-all cursor-pointer ${
                        projectType === t.id
                          ? "bg-[#0F2A1D] text-white border-[#0F2A1D]"
                          : "bg-white text-[#0F2A1D]/80 border-[#C5A85A]/30 hover:border-[#C5A85A]"
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* 2. Construction Quality slider */}
              <div className="space-y-4 mb-6">
                <label className="text-[10px] text-[#C5A85A] font-light tracking-widest uppercase block">
                  2. Architectural Finish Standard
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: "standard", label: "Standard Grade" },
                    { id: "premium", label: "High Premium" },
                    { id: "ultra", label: "Ultra Luxury" },
                  ].map((q) => (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => setConstructionQuality(q.id as any)}
                      className={`py-2 text-[9px] font-light tracking-wider uppercase rounded-xs border transition-all cursor-pointer ${
                        constructionQuality === q.id
                          ? "bg-[#0F2A1D] text-white border-[#0F2A1D]"
                          : "bg-white text-[#0F2A1D]/80 border-[#C5A85A]/30 hover:border-[#C5A85A]"
                      }`}
                    >
                      {q.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* 3. Slider Area SqFt */}
              <div className="space-y-4 mb-8">
                <div className="flex items-center justify-between text-[10px] text-[#C5A85A] font-light tracking-widest uppercase">
                  <span>3. Built-Up Area Size</span>
                  <span className="font-mono text-[#0F2A1D] font-normal">{areaSqFt} Sq.Ft.</span>
                </div>
                <input
                  type="range"
                  min={projectType === "consulting" ? 100 : 500}
                  max={10000}
                  step={100}
                  value={areaSqFt}
                  onChange={(e) => setAreaSqFt(Number(e.target.value))}
                  className="w-full accent-[#C5A85A] bg-architectural-linen cursor-pointer h-1"
                />
                <div className="flex justify-between text-[9px] text-[#0F2A1D]/70 font-mono uppercase">
                  <span>{projectType === "consulting" ? "100" : "500"} sq.ft</span>
                  <span>10,000 sq.ft</span>
                </div>
              </div>
            </div>

            {/* Price Output Box */}
            <div className="bg-white border border-[#C5A85A]/30 p-5 rounded-sm">
              <span className="text-[8px] text-[#C5A85A] font-light tracking-wider uppercase block mb-1">
                Estimated Civil Budget Range
              </span>
              <div className="text-lg md:text-xl font-normal text-[#0F2A1D] mb-2">
                {formatINR(estimatedCost.min)} <span className="text-xs text-[#C5A85A] font-light">to</span> {formatINR(estimatedCost.max)}
              </div>
              <p className="text-[10px] text-[#0F2A1D]/80 leading-normal font-light flex gap-1.5 items-start">
                <Info className="w-3.5 h-3.5 text-[#C5A85A] shrink-0 mt-0.5" />
                <span>Standard Sangli district civil engineering material rates (cement, steel, AAC blocks) applied. Includes turnkey estimation buffer.</span>
              </p>

              <button
                type="button"
                onClick={handleApplyEstimate}
                className="w-full text-center border-[0.5px] border-[#C5A85A] text-[#0F2A1D] hover:bg-[#0F2A1D] hover:text-white mt-4 py-2.5 text-[9px] font-light tracking-widest uppercase transition-all duration-300 rounded-xs cursor-pointer"
              >
                Apply Estimate to Message Form
              </button>
            </div>
          </div>

          {/* Right Column: Contact Inquiry Form */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            {isSubmitted ? (
              <div className="bg-[#0F2A1D]/5 border border-[#C5A85A]/30 rounded-sm p-8 text-center space-y-4">
                <CheckCircle2 className="w-12 h-12 text-[#C5A85A] mx-auto stroke-[1.2]" />
                <h3 className="text-[#0F2A1D] font-normal text-lg tracking-wide">
                  Enquiry Submitted Successfully
                </h3>
                <p className="text-xs text-[#0F2A1D]/95 leading-relaxed max-w-md mx-auto font-light">
                  Your civil specifications have been logged inside the database. Chief Engineer <strong>Kiran Patil</strong> (Unique Construction) has been alerted. We will review your site coordinates and get back to you shortly at your registered details.
                </p>
                <button
                  type="button"
                  onClick={() => setIsSubmitted(false)}
                  className="px-6 py-2.5 border-[0.5px] border-[#C5A85A] text-[#0F2A1D] hover:bg-[#0F2A1D] hover:text-white text-[10px] font-light tracking-widest uppercase transition-all rounded-xs cursor-pointer"
                >
                  Submit Another Project
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Name */}
                <div className="space-y-2">
                  <label className="text-[10px] text-[#C5A85A] font-light tracking-widest uppercase block">
                    Full Client Name
                  </label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#C5A85A]/60" />
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g., Kiran Patil"
                      className="w-full bg-[#F7F5F0] focus:bg-white border border-[#C5A85A]/30 focus:border-[#C5A85A] pl-11 pr-4 py-3 text-xs font-light text-[#0F2A1D] placeholder-[#0F2A1D]/35 transition-all outline-none rounded-sm"
                    />
                  </div>
                  {errors.name && <p className="text-[9px] font-mono text-red-600 tracking-wider uppercase mt-1">{errors.name}</p>}
                </div>

                {/* Email and Phone */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Email */}
                  <div className="space-y-2">
                    <label className="text-[10px] text-[#C5A85A] font-light tracking-widest uppercase block">
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#C5A85A]/60" />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="e.g., kiranpatil3534@gmail.com"
                        className="w-full bg-[#F7F5F0] focus:bg-white border border-[#C5A85A]/30 focus:border-[#C5A85A] pl-11 pr-4 py-3 text-xs font-light text-[#0F2A1D] placeholder-[#0F2A1D]/35 transition-all outline-none rounded-sm"
                      />
                    </div>
                    {errors.email && <p className="text-[9px] font-mono text-red-600 tracking-wider uppercase mt-1">{errors.email}</p>}
                  </div>

                  {/* Phone */}
                  <div className="space-y-2">
                    <label className="text-[10px] text-[#C5A85A] font-light tracking-widest uppercase block">
                      Mobile Number (India)
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#C5A85A]/60" />
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="e.g., +91 84590 81484"
                        className="w-full bg-[#F7F5F0] focus:bg-white border border-[#C5A85A]/30 focus:border-[#C5A85A] pl-11 pr-4 py-3 text-xs font-light text-[#0F2A1D] placeholder-[#0F2A1D]/35 transition-all outline-none rounded-sm"
                      />
                    </div>
                    {errors.phone && <p className="text-[9px] font-mono text-red-600 tracking-wider uppercase mt-1">{errors.phone}</p>}
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <label className="text-[10px] text-[#C5A85A] font-light tracking-widest uppercase block">
                    Site Location & Structural Requirements
                  </label>
                  <div className="relative">
                    <MessageSquare className="absolute left-4 top-4 w-4 h-4 text-[#C5A85A]/60" />
                    <textarea
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Describe your site details (e.g. plot area, G+2 floor configurations, structural drawings required, location in Sangli or surrounding districts)..."
                      className="w-full bg-[#F7F5F0] focus:bg-white border border-[#C5A85A]/30 focus:border-[#C5A85A] pl-11 pr-4 py-3 text-xs font-light text-[#0F2A1D] placeholder-[#0F2A1D]/35 transition-all outline-none rounded-sm resize-none"
                    />
                  </div>
                  {errors.message && <p className="text-[9px] font-mono text-red-600 tracking-wider uppercase mt-1">{errors.message}</p>}
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2.5 bg-[#0F2A1D] hover:bg-[#0F2A1D]/90 text-white font-light tracking-widest uppercase py-4 px-6 text-xs transition-all duration-300 shadow-md rounded-sm cursor-pointer"
                >
                  <Send className="w-4 h-4 text-[#C5A85A]" />
                  <span>Transmit Enquiry Details</span>
                </button>

              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
