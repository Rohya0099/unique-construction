"use client";

import React from "react";

export default function AdminDashboardLayout({
  children
}: {
  children: React.ReactNode;
}) {
  const currentPath = typeof window !== "undefined" ? window.location.pathname : "";

  const menuItems = [
    { label: "Overview", path: "/dashboard" },
    { label: "Form Enquiries", path: "/dashboard/enquiries" },
    { label: "Portfolio Works", path: "/dashboard/projects" },
    { label: "Gallery Assets", path: "/dashboard/gallery" },
    { label: "System Settings", path: "/dashboard/settings" }
  ];

  return (
    <div className="min-h-screen bg-white flex text-[#0F2A1D] selection:bg-[#C5A85A]/30 font-sans">
      
      {/* Sidebar Navigation - Deep Forest Green block background */}
      <aside className="w-64 bg-[#0F2A1D] text-[#F7F5F0]/90 flex flex-col justify-between border-r border-[#C5A85A]/20">
        <div className="p-8 space-y-12">
          
          {/* Logo Brand Header */}
          <div className="space-y-1">
            <span className="text-sm tracking-[0.25em] font-light block text-white">
              UNIQUE ADMIN
            </span>
            <span className="text-[8px] tracking-[0.4em] uppercase text-[#C5A85A] block">
              Back-Office Console
            </span>
          </div>

          {/* Navigation Items */}
          <nav className="flex flex-col gap-5">
            {menuItems.map((item) => {
              const isActive = currentPath === item.path || (item.path === "/dashboard" && currentPath === "/dashboard/");
              return (
                <a
                  key={item.label}
                  href={item.path}
                  className={`group relative text-xs tracking-widest uppercase py-2 transition-all duration-300 font-light ${
                    isActive ? "text-[#C5A85A]" : "text-[#F7F5F0]/60 hover:text-white"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <div className="absolute left-[-24px] top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-[#C5A85A] rounded-full"></div>
                  )}
                </a>
              );
            })}
          </nav>
        </div>

        {/* Footer info block */}
        <div className="p-8 border-t border-[#C5A85A]/10 text-left space-y-1">
          <span className="text-[10px] tracking-[0.2em] uppercase block text-[#C5A85A] font-light">
            Kiran Patil
          </span>
          <span className="text-[8px] tracking-[0.1em] text-[#F7F5F0]/40 block uppercase">
            Chief Civil Engineer
          </span>
        </div>
      </aside>

      {/* Main Content Workspace Container */}
      <main className="flex-grow bg-[#F7F5F0]/40 min-h-screen p-8 md:p-12 overflow-y-auto relative">
        <div className="absolute inset-0 bg-blueprint-lines opacity-[0.03] pointer-events-none"></div>
        <div className="max-w-6xl mx-auto relative z-10 space-y-12">
          {children}
        </div>
      </main>

    </div>
  );
}
