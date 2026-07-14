"use client";

import React, { useState } from "react";
import { motion } from "motion/react";

export default function AdminLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    
    if (!email || !password) {
      setError("Please fill in all credentials.");
      return;
    }

    setLoading(true);
    // Mimic secure server action authentication check
    setTimeout(() => {
      setLoading(false);
      if (email === "kiranpatil3534@gmail.com" && password === "Unique2018") {
        // Redirect to dashboard page
        window.location.href = "/dashboard";
      } else {
        setError("Invalid credentials. Please contact structural administration if you forgot password.");
      }
    }, 1200);
  };

  return (
    <div className="min-h-screen w-full bg-[#F7F5F0] flex flex-col items-center justify-center p-6 selection:bg-[#C5A85A]/30">
      
      {/* Background Blueprint Decorative Lines */}
      <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,transparent,transparent_20px,rgba(197,168,90,0.015)_20px,rgba(197,168,90,0.015)_21px)] pointer-events-none"></div>

      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md bg-white border border-[#C5A85A]/30 shadow-fine-border p-10 z-10 space-y-8"
      >
        <div className="text-center space-y-2">
          <span className="text-[9px] tracking-[0.4em] uppercase text-[#C5A85A] block font-light">
            Unique Construction Portal
          </span>
          <h2 className="text-2xl font-light text-[#0F2A1D] tracking-tight">
            Admin <span className="font-serif italic text-[#C5A85A]">Authentication</span>
          </h2>
          <div className="h-[0.5px] w-16 bg-[#C5A85A]/30 mx-auto mt-4"></div>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-1">
            <label className="text-[10px] tracking-widest uppercase text-[#0F2A1D]/60 block font-light">
              Security Email
            </label>
            <input 
              type="email" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="kiranpatil3534@gmail.com" 
              className="w-full bg-transparent border-b border-[#C5A85A]/30 py-2.5 text-sm font-light text-[#0F2A1D] focus:outline-none focus:border-[#0F2A1D] transition-colors placeholder:text-[#0F2A1D]/20"
            />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] tracking-widest uppercase text-[#0F2A1D]/60 block font-light">
              Admin Password
            </label>
            <input 
              type="password" 
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;" 
              className="w-full bg-transparent border-b border-[#C5A85A]/30 py-2.5 text-sm font-light text-[#0F2A1D] focus:outline-none focus:border-[#0F2A1D] transition-colors placeholder:text-[#0F2A1D]/20"
            />
          </div>

          {error && (
            <div className="text-xs text-rose-600 font-light bg-rose-50/50 p-3 border-l border-rose-500">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 bg-[#0F2A1D] hover:bg-[#C5A85A] text-white text-xs tracking-widest uppercase font-light transition-all duration-300 rounded-xs cursor-pointer disabled:opacity-50"
          >
            {loading ? "Authenticating Authority..." : "Secure Sign In &rarr;"}
          </button>
        </form>

        <div className="text-center">
          <a 
            href="/" 
            className="text-[10px] tracking-widest uppercase text-[#0F2A1D]/50 hover:text-[#0F2A1D] transition-colors font-light"
          >
            &larr; Back to Public Blueprint
          </a>
        </div>
      </motion.div>

    </div>
  );
}
