"use client";

import React from "react";
import AdminDashboardLayout from "./layout";

export default function AdminOverviewDashboard() {
  return (
    <AdminDashboardLayout>
      
      {/* Page Title */}
      <div className="space-y-2">
        <div className="flex items-center gap-4">
          <div className="h-[1px] w-12 bg-[#C5A85A]"></div>
          <span className="text-[10px] tracking-[0.3em] uppercase text-[#C5A85A] font-light">
            System Overview
          </span>
        </div>
        <h1 className="text-3xl font-light tracking-tight text-[#0F2A1D]">
          Workspace <span className="font-serif italic text-[#C5A85A]">Telemetry</span>
        </h1>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Metric 1 */}
        <div className="bg-white border border-[#C5A85A]/20 p-8 space-y-4">
          <span className="text-[10px] tracking-widest uppercase text-[#0F2A1D]/50 font-light block">
            Total Enquiries
          </span>
          <div className="flex items-baseline justify-between">
            <span className="text-5xl font-extralight text-[#0F2A1D]">
              24
            </span>
            <span className="text-xs text-[#C5A85A] font-light font-mono">
              +12 New
            </span>
          </div>
          <div className="h-[0.5px] bg-[#C5A85A]/20 w-full pt-1"></div>
          <p className="text-xs text-[#0F2A1D]/60 font-light">
            Customer inquiries logged from public contact portals.
          </p>
        </div>

        {/* Metric 2 */}
        <div className="bg-white border border-[#C5A85A]/20 p-8 space-y-4">
          <span className="text-[10px] tracking-widest uppercase text-[#0F2A1D]/50 font-light block">
            Portfolio Count
          </span>
          <div className="flex items-baseline justify-between">
            <span className="text-5xl font-extralight text-[#0F2A1D]">
              08
            </span>
            <span className="text-xs text-[#C5A85A] font-light font-mono">
              Completed
            </span>
          </div>
          <div className="h-[0.5px] bg-[#C5A85A]/20 w-full pt-1"></div>
          <p className="text-xs text-[#0F2A1D]/60 font-light">
            Verified structural design landmarks stored in database.
          </p>
        </div>

        {/* Metric 3 */}
        <div className="bg-white border border-[#C5A85A]/20 p-8 space-y-4">
          <span className="text-[10px] tracking-widest uppercase text-[#0F2A1D]/50 font-light block">
            Active Sites
          </span>
          <div className="flex items-baseline justify-between">
            <span className="text-5xl font-extralight text-[#0F2A1D]">
              03
            </span>
            <span className="text-xs text-[#C5A85A] font-light font-mono">
              Under Audit
            </span>
          </div>
          <div className="h-[0.5px] bg-[#C5A85A]/20 w-full pt-1"></div>
          <p className="text-xs text-[#0F2A1D]/60 font-light">
            Live site casting ongoing across Sangli municipal zones.
          </p>
        </div>

      </div>

      {/* System Notice Box */}
      <div className="p-8 bg-[#0F2A1D] text-white border border-[#C5A85A]/30 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="space-y-2">
          <h3 className="text-sm font-light tracking-wide text-[#C5A85A]">
            Secured Admin State Connected
          </h3>
          <p className="text-xs font-light text-white/75 max-w-2xl leading-relaxed">
            All system logs are fully replicated to the local browser storage buffer first. To synchronize structural changes directly with your database, ensure Supabase secrets are fully updated in settings panel.
          </p>
        </div>
        <a 
          href="/dashboard/projects"
          className="px-6 py-2.5 bg-transparent border border-[#C5A85A] text-[#C5A85A] hover:bg-[#C5A85A] hover:text-white text-xs tracking-widest uppercase font-light transition-all duration-300"
        >
          Manage Projects &rarr;
        </a>
      </div>

    </AdminDashboardLayout>
  );
}
