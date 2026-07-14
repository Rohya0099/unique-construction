"use client";

import React, { useState, useEffect } from "react";
import AdminDashboardLayout from "../layout";

interface Enquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  status: "NEW" | "REVIEWED";
  createdAt: string;
}

const initialEnquiries: Enquiry[] = [
  {
    id: "enq-1",
    name: "Suhas Thipse",
    email: "suhas.thipse@outlook.com",
    phone: "+919822301548",
    message: "Requested BOQ estimation and soil mechanics report for 3-story residential bungalow at Wanlesswadi, Sangli.",
    status: "NEW",
    createdAt: "2026-07-09T14:30:00Z"
  },
  {
    id: "enq-2",
    name: "Amit Deshmukh",
    email: "amit.deshmukh@gmail.com",
    phone: "+918888023412",
    message: "Need commercial architectural layout planning for G+2 shop complex near Miraj High-road.",
    status: "REVIEWED",
    createdAt: "2026-07-08T09:15:00Z"
  },
  {
    id: "enq-3",
    name: "Prachi Patil",
    email: "prachi.patil@yahoo.co.in",
    phone: "+919145620987",
    message: "Bungalow turnkey construction enquiry. Looking for a structural calculation check and full construction timeline.",
    status: "NEW",
    createdAt: "2026-07-07T18:45:00Z"
  }
];

export default function EnquiriesAdminPage() {
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);

  useEffect(() => {
    // Load from localStorage or fall back to pre-seeded list
    const stored = localStorage.getItem("unique_construction_enquiries");
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (parsed && parsed.length > 0) {
          setEnquiries(parsed);
          return;
        }
      } catch (e) {}
    }
    setEnquiries(initialEnquiries);
  }, []);

  const toggleStatus = (id: string) => {
    const updated = enquiries.map((enq) => {
      if (enq.id === id) {
        return {
          ...enq,
          status: enq.status === "NEW" ? "REVIEWED" : "NEW" as const
        };
      }
      return enq;
    });
    setEnquiries(updated);
    localStorage.setItem("unique_construction_enquiries", JSON.stringify(updated));
  };

  const getWhatsAppLink = (phone: string, name: string) => {
    // Standard sanitized Indian telephone formatting for direct message link
    const sanitized = phone.replace(/[^0-9]/g, "");
    const finalPhone = sanitized.startsWith("91") ? sanitized : `91${sanitized}`;
    const text = encodeURIComponent(`Hello ${name}, this is Kiran Patil from Unique Construction Sangli. We received your structural civil enquiry...`);
    return `https://wa.me/${finalPhone}?text=${text}`;
  };

  return (
    <AdminDashboardLayout>
      
      {/* Header and counter */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div className="space-y-2">
          <div className="flex items-center gap-4">
            <div className="h-[1px] w-12 bg-[#C5A85A]"></div>
            <span className="text-[10px] tracking-[0.3em] uppercase text-[#C5A85A] font-light">
              Prospect Directory
            </span>
          </div>
          <h1 className="text-3xl font-light tracking-tight text-[#0F2A1D]">
            Form <span className="font-serif italic text-[#C5A85A]">Enquiries</span>
          </h1>
        </div>
        <div className="text-xs text-[#0F2A1D]/60 font-mono bg-white border border-[#C5A85A]/20 px-4 py-2">
          Active Leads: {enquiries.filter(e => e.status === "NEW").length} Total
        </div>
      </div>

      {/* Main Table Panel */}
      <div className="bg-white border border-[#C5A85A]/20 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#C5A85A]/20 bg-[#F7F5F0]/50 text-[#0F2A1D] text-[10px] tracking-widest uppercase font-light">
                <th className="p-6 font-normal">Sender Profile</th>
                <th className="p-6 font-normal">Contact Details</th>
                <th className="p-6 font-normal">Message Body</th>
                <th className="p-6 font-normal">Date Received</th>
                <th className="p-6 font-normal">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#C5A85A]/10 text-xs font-light text-[#0F2A1D]/90">
              {enquiries.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-12 text-center text-[#0F2A1D]/50">
                    No active enquiries registered on this municipal ledger.
                  </td>
                </tr>
              ) : (
                enquiries.map((enq) => (
                  <tr key={enq.id} className="hover:bg-[#F7F5F0]/20 transition-colors">
                    <td className="p-6 font-normal">
                      <div className="flex items-center gap-2">
                        <span className={`w-1.5 h-1.5 rounded-full ${enq.status === "NEW" ? "bg-emerald-600" : "bg-neutral-300"}`}></span>
                        <span>{enq.name}</span>
                      </div>
                    </td>
                    <td className="p-6 space-y-1">
                      <a href={`mailto:${enq.email}`} className="block hover:text-[#C5A85A] transition-colors font-mono">{enq.email}</a>
                      <a href={`tel:${enq.phone}`} className="block hover:text-[#C5A85A] transition-colors font-mono">{enq.phone}</a>
                    </td>
                    <td className="p-6 max-w-sm">
                      <p className="line-clamp-2 leading-relaxed text-[#0F2A1D]/75">{enq.message}</p>
                    </td>
                    <td className="p-6 font-mono text-[10px] text-[#0F2A1D]/50">
                      {new Date(enq.createdAt).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric"
                      })}
                    </td>
                    <td className="p-6 flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                      {/* Toggle status link button */}
                      <button
                        onClick={() => toggleStatus(enq.id)}
                        className={`text-[9px] tracking-widest uppercase font-light border pb-1.5 pt-1 px-3 transition-colors ${
                          enq.status === "NEW"
                            ? "border-emerald-600/30 text-emerald-700 hover:bg-emerald-50"
                            : "border-neutral-300 text-neutral-500 hover:bg-neutral-100"
                        }`}
                      >
                        {enq.status === "NEW" ? "Mark Reviewed" : "Mark New"}
                      </button>

                      {/* Send WhatsApp message */}
                      <a
                        href={getWhatsAppLink(enq.phone, enq.name)}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[9px] tracking-widest uppercase font-light text-[#C5A85A] hover:text-[#0F2A1D] transition-colors border-b border-transparent hover:border-[#0F2A1D]"
                      >
                        WhatsApp &rarr;
                      </a>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

    </AdminDashboardLayout>
  );
}
