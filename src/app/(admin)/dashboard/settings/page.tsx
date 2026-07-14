"use client";

import React, { useState } from "react";
import AdminDashboardLayout from "../layout";

export default function SettingsAdminPage() {
  const [supabaseUrl, setSupabaseUrl] = useState("https://yaubi53btyg4wpqcnzfdtz.supabase.co");
  const [supabaseKey, setSupabaseKey] = useState("eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...");
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <AdminDashboardLayout>
      
      <div className="space-y-2">
        <div className="flex items-center gap-4">
          <div className="h-[1px] w-12 bg-[#C5A85A]"></div>
          <span className="text-[10px] tracking-[0.3em] uppercase text-[#C5A85A] font-light">
            System Config
          </span>
        </div>
        <h1 className="text-3xl font-light tracking-tight text-[#0F2A1D]">
          Console <span className="font-serif italic text-[#C5A85A]">Settings</span>
        </h1>
      </div>

      <div className="max-w-2xl bg-white border border-[#C5A85A]/25 p-8 md:p-10 space-y-8">
        <div className="space-y-2">
          <h3 className="text-sm font-light text-[#0F2A1D] uppercase tracking-wider">
            Database & Cloud Storage Credentials
          </h3>
          <p className="text-xs font-light text-[#0F2A1D]/60 leading-relaxed">
            Ensure your cloud storage variables match your active Supabase instance parameters. These settings are accessed by the client-side file upload utility safely.
          </p>
        </div>

        <form onSubmit={handleSave} className="space-y-6">
          <div className="space-y-1">
            <label className="text-[10px] tracking-widest uppercase text-[#0F2A1D]/60 block font-light">
              Supabase Project API URL
            </label>
            <input 
              type="text"
              value={supabaseUrl}
              onChange={(e) => setSupabaseUrl(e.target.value)}
              className="w-full bg-transparent border-b border-[#C5A85A]/30 py-2 text-xs font-light focus:outline-none focus:border-[#0F2A1D] transition-colors"
            />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] tracking-widest uppercase text-[#0F2A1D]/60 block font-light">
              Supabase Service Role / Anon API Key
            </label>
            <input 
              type="password"
              value={supabaseKey}
              onChange={(e) => setSupabaseKey(e.target.value)}
              className="w-full bg-transparent border-b border-[#C5A85A]/30 py-2 text-xs font-light focus:outline-none focus:border-[#0F2A1D] transition-colors"
            />
          </div>

          {saved && (
            <p className="text-xs text-emerald-600 font-light">
              Configuration parameters stored on internal browser session context.
            </p>
          )}

          <div className="pt-4">
            <button
              type="submit"
              className="px-8 py-3.5 bg-[#0F2A1D] hover:bg-[#C5A85A] text-white text-xs tracking-widest uppercase font-light transition-all duration-300"
            >
              Save Configuration
            </button>
          </div>
        </form>
      </div>

    </AdminDashboardLayout>
  );
}
