"use client";

import React, { useState } from "react";
import { Mail, Phone, Calendar, ClipboardCheck, Trash2, ShieldCheck, CheckCircle2, UserCheck, Inbox, MessageSquare, Search } from "lucide-react";
import { Enquiry, EnquiryStatus } from "../types";
import { motion, AnimatePresence } from "motion/react";

interface AdminConsoleProps {
  enquiries: Enquiry[];
  onUpdateStatus: (id: string, status: EnquiryStatus) => void;
  onDeleteEnquiry: (id: string) => void;
}

export default function AdminConsole({ enquiries, onUpdateStatus, onDeleteEnquiry }: AdminConsoleProps) {
  const [filterStatus, setFilterStatus] = useState<"ALL" | EnquiryStatus>("ALL");
  const [selectedEnquiry, setSelectedEnquiry] = useState<Enquiry | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const getWhatsAppLink = (enquiry: Enquiry) => {
    const targetPhone = "918459081484";
    const baseText = `Hello Kiran, a new construction inquiry has been received from ${enquiry.name} for Sangli, MH.\n\n` +
      `📞 Phone: ${enquiry.phone}\n` +
      `✉️ Email: ${enquiry.email}\n` +
      `💬 Details: ${enquiry.message}`;
    return `https://api.whatsapp.com/send?phone=${targetPhone}&text=${encodeURIComponent(baseText)}`;
  };

  // Status Badge Colors helper
  const getStatusBadge = (status: EnquiryStatus) => {
    switch (status) {
      case "NEW":
        return {
          bg: "bg-amber-50 text-amber-800 border-amber-200/50",
          label: "New Request",
          dot: "bg-amber-400"
        };
      case "CONTACTED":
        return {
          bg: "bg-blue-50 text-blue-800 border-blue-200/50",
          label: "Contacted",
          dot: "bg-blue-400"
        };
      case "IN_PROGRESS":
        return {
          bg: "bg-[#0F2A1D]/5 text-[#0F2A1D] border-[#0F2A1D]/20",
          label: "In Consultation",
          dot: "bg-[#0F2A1D]"
        };
      case "CLOSED":
        return {
          bg: "bg-gray-100 text-gray-700 border-gray-300/40",
          label: "Archived",
          dot: "bg-gray-400"
        };
    }
  };

  const filteredEnquiries = enquiries.filter((item) => {
    const matchesStatus = filterStatus === "ALL" || item.status === filterStatus;
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.phone.includes(searchQuery) ||
      item.message.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  // Compute stat matrices
  const statTotal = enquiries.length;
  const statNew = enquiries.filter((e) => e.status === "NEW").length;
  const statInConsult = enquiries.filter((e) => e.status === "IN_PROGRESS").length;
  const statClosed = enquiries.filter((e) => e.status === "CLOSED").length;

  return (
    <div className="bg-[#F7F5F0] rounded-sm border border-[#C5A85A]/30 p-6 md:p-8">
      
      {/* Admin Title bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-[#C5A85A]/25 pb-6 mb-8 gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 border border-[#C5A85A]/30 rounded-sm flex items-center justify-center bg-[#0F2A1D] text-[#C5A85A] shadow-sm">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-[#0F2A1D] text-sm font-normal tracking-widest uppercase leading-none mb-1">
              CRM Enquiry Inbox
            </h3>
            <span className="text-[10px] text-[#C5A85A] font-light tracking-[0.15em] uppercase">
              Secure Administrative Deck
            </span>
          </div>
        </div>

        {/* Filter Controls & Search */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          {/* Search Input */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#C5A85A]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search clients, phones, specs..."
              className="w-full sm:w-[220px] bg-white border border-[#C5A85A]/30 focus:border-[#C5A85A] pl-9 pr-3 py-1.5 text-[10px] font-light text-[#0F2A1D] placeholder-[#0F2A1D]/40 transition-all outline-none rounded-xs"
            />
          </div>

          {/* Filter Controls */}
          <div className="flex flex-wrap items-center gap-1.5 bg-[#F7F5F0] p-1 rounded-sm border border-[#C5A85A]/30">
            {(["ALL", "NEW", "CONTACTED", "IN_PROGRESS", "CLOSED"] as const).map((status) => (
              <button
                key={status}
                onClick={() => setFilterStatus(status)}
                className={`px-3 py-1 text-[9px] font-light tracking-widest uppercase transition-all duration-300 rounded-xs cursor-pointer ${
                  filterStatus === status
                    ? "bg-[#0F2A1D] text-white shadow-sm"
                    : "text-[#0F2A1D]/60 hover:text-[#0F2A1D] hover:bg-white"
                }`}
              >
                {status === "ALL" ? "All Inbox" : status}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Stats cards strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Total Received", value: statTotal, icon: Inbox, color: "text-[#0F2A1D]" },
          { label: "Unattended Requests", value: statNew, icon: Mail, color: "text-amber-600" },
          { label: "Active Consulting", value: statInConsult, icon: UserCheck, color: "text-[#0F2A1D]" },
          { label: "Archived Leads", value: statClosed, icon: ClipboardCheck, color: "text-gray-500" },
        ].map((stat, idx) => (
          <div key={idx} className="bg-white border border-[#C5A85A]/30 rounded-sm p-4 shadow-fine-border">
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="text-[10px] text-[#0F2A1D]/70 tracking-wider font-light uppercase">
                {stat.label}
              </span>
              <stat.icon className={`w-4 h-4 ${stat.color} opacity-80`} />
            </div>
            <p className={`text-xl font-normal ${stat.color}`}>
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      {/* Main Board Grid split: List and Details */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Inbox List (Left) */}
        <div className={`${selectedEnquiry ? "lg:col-span-6" : "lg:col-span-12"} space-y-3 max-h-[500px] overflow-y-auto pr-2`}>
          {filteredEnquiries.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-sm border border-dashed border-[#C5A85A]/35">
              <Inbox className="w-8 h-8 text-[#C5A85A]/40 mx-auto mb-3 stroke-[1.2]" />
              <p className="text-xs text-[#0F2A1D]/50 tracking-wide font-light">
                No customer inquiries matching this status.
              </p>
            </div>
          ) : (
            filteredEnquiries.map((enquiry) => {
              const badge = getStatusBadge(enquiry.status);
              const isActive = selectedEnquiry?.id === enquiry.id;

              return (
                <div
                  key={enquiry.id}
                  onClick={() => setSelectedEnquiry(enquiry)}
                  className={`p-4 bg-white border rounded-sm hover:border-[#C5A85A] shadow-fine-border cursor-pointer transition-all duration-300 ${
                    isActive ? "ring-1 ring-[#C5A85A] border-[#C5A85A] bg-[#0F2A1D]/[0.01]" : "border-[#C5A85A]/30"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3 mb-2">
                    <p className="text-[11px] font-normal text-[#0F2A1D] tracking-wide truncate">
                      {enquiry.name}
                    </p>
                    <span className={`px-2 py-0.5 border text-[8px] font-light tracking-widest uppercase rounded-sm flex items-center gap-1.5 ${badge.bg}`}>
                      <span className={`w-1 h-1 rounded-full ${badge.dot}`}></span>
                      {badge.label}
                    </span>
                  </div>
                  
                  <p className="text-[11px] text-[#0F2A1D]/80 leading-relaxed line-clamp-1 mb-3">
                    {enquiry.message}
                  </p>

                  <div className="flex items-center justify-between text-[9px] text-[#0F2A1D]/60 font-mono">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-[#C5A85A]" />
                      <span>{new Date(enquiry.createdAt).toLocaleDateString()}</span>
                    </div>
                    <span>{enquiry.phone}</span>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Selected Detail Panel (Right) */}
        <AnimatePresence>
          {selectedEnquiry && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="lg:col-span-6 bg-white border border-[#C5A85A]/30 rounded-sm p-6 shadow-luxury-elevation relative"
            >
              {/* Close Panel Button */}
              <button
                onClick={() => setSelectedEnquiry(null)}
                className="absolute top-4 right-4 text-[#0F2A1D]/50 hover:text-[#0F2A1D] text-xs tracking-wider uppercase font-light focus:outline-none cursor-pointer"
              >
                Close ×
              </button>

              <h4 className="text-[#0F2A1D] font-normal text-sm tracking-widest uppercase mb-1">
                Client Case File
              </h4>
              <p className="text-[9px] font-mono text-[#C5A85A] tracking-wide uppercase mb-6">
                Ref: #{selectedEnquiry.id.slice(0, 8)}
              </p>

              {/* Client Specs Table */}
              <div className="space-y-4 border-b border-[#C5A85A]/20 pb-5 mb-5">
                <div>
                  <span className="text-[9px] text-[#C5A85A] tracking-wider font-light uppercase block mb-1">
                    Customer Name
                  </span>
                  <p className="text-xs text-[#0F2A1D] font-normal">
                    {selectedEnquiry.name}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-[9px] text-[#C5A85A] tracking-wider font-light uppercase block mb-1">
                      Email Address
                    </span>
                    <a
                      href={`mailto:${selectedEnquiry.email}`}
                      className="text-xs text-[#0F2A1D] font-mono hover:text-[#C5A85A] flex items-center gap-1.5"
                    >
                      <Mail className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">{selectedEnquiry.email}</span>
                    </a>
                  </div>
                  <div>
                    <span className="text-[9px] text-[#C5A85A] tracking-wider font-light uppercase block mb-1">
                      Mobile Number
                    </span>
                    <a
                      href={`tel:${selectedEnquiry.phone}`}
                      className="text-xs text-[#0F2A1D] font-mono hover:text-[#C5A85A] flex items-center gap-1.5"
                    >
                      <Phone className="w-3.5 h-3.5 shrink-0" />
                      <span>{selectedEnquiry.phone}</span>
                    </a>
                  </div>
                </div>

                <div>
                  <span className="text-[9px] text-[#C5A85A] tracking-wider font-light uppercase block mb-1">
                    Client Message
                  </span>
                  <p className="text-xs text-[#0F2A1D]/90 leading-relaxed bg-[#F7F5F0] p-3.5 border border-[#C5A85A]/30 rounded-sm font-light whitespace-pre-line">
                    {selectedEnquiry.message}
                  </p>
                </div>
              </div>

              {/* Action Update Actions */}
              <div className="space-y-4">
                <span className="text-[9px] text-[#C5A85A] tracking-wider font-light uppercase block">
                  Workflow Status Actions
                </span>
                
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { st: "NEW", lbl: "Reset to New", ic: Inbox },
                    { st: "CONTACTED", lbl: "Mark Contacted", ic: Mail },
                    { st: "IN_PROGRESS", lbl: "Launch Consult", ic: UserCheck },
                    { st: "CLOSED", lbl: "Archive Client", ic: CheckCircle2 },
                  ].map((action) => (
                    <button
                      key={action.st}
                      onClick={() => {
                        onUpdateStatus(selectedEnquiry.id, action.st as EnquiryStatus);
                        setSelectedEnquiry({ ...selectedEnquiry, status: action.st as EnquiryStatus });
                      }}
                      className={`flex items-center gap-2 p-2.5 rounded-sm text-[10px] font-light tracking-wide border transition-all duration-300 cursor-pointer ${
                        selectedEnquiry.status === action.st
                          ? "bg-[#0F2A1D] text-[#C5A85A] border-[#0F2A1D] shadow-sm"
                          : "bg-[#F7F5F0] text-[#0F2A1D]/80 border-[#C5A85A]/30 hover:border-[#C5A85A] hover:bg-white"
                      }`}
                    >
                      <action.ic className="w-3.5 h-3.5 text-[#C5A85A] shrink-0" />
                      <span>{action.lbl}</span>
                    </button>
                  ))}
                </div>

                <a
                  href={getWhatsAppLink(selectedEnquiry)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 bg-[#0F2A1D] hover:bg-[#C5A85A]/10 border border-[#C5A85A] text-[#C5A85A] py-3 text-[9px] font-light tracking-widest uppercase transition-all duration-300 mt-4 rounded-sm cursor-pointer"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Launch WhatsApp Chat</span>
                </a>

                <button
                  onClick={() => {
                    onDeleteEnquiry(selectedEnquiry.id);
                    setSelectedEnquiry(null);
                  }}
                  className="w-full flex items-center justify-center gap-2 border-[0.5px] border-red-200/50 hover:bg-red-50 text-red-700 py-3 text-[9px] font-light tracking-widest uppercase transition-all duration-300 mt-3 rounded-sm cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Delete Record</span>
                </button>
              </div>

            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
