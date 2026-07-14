"use client";

import React, { useState, useRef } from "react";
import { UploadCloud, CheckCircle, AlertCircle, RefreshCw } from "lucide-react";
import { uploadPortfolioImage } from "../../lib/upload";

interface FileUploadProps {
  onUploadSuccess: (url: string) => void;
  label?: string;
}

export default function FileUpload({ onUploadSuccess, label = "Upload Document or Media" }: FileUploadProps) {
  const [dragActive, setDragActive] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [uploadedUrl, setUploadedUrl] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Handle Drag Events
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  // Process File and Trigger Upload
  const processAndUploadFile = async (file: File) => {
    if (!file) return;

    // Check if the file is an image
    if (!file.type.startsWith("image/")) {
      setErrorMsg("Invalid file type. Please upload a JPEG, PNG, or WebP image.");
      return;
    }

    // Clear previous states
    setErrorMsg(null);
    setIsUploading(true);
    setFileName(file.name);

    try {
      // Calls our optimized client-side compressed uploader
      const uploadedUrl = await uploadPortfolioImage(file);
      setUploadedUrl(uploadedUrl);
      onUploadSuccess(uploadedUrl);
    } catch (err: any) {
      console.error("Upload error details:", err);
      setErrorMsg(err.message || "An error occurred during secure storage upload.");
    } finally {
      setIsUploading(false);
    }
  };

  // Handle Drop event
  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      await processAndUploadFile(e.dataTransfer.files[0]);
    }
  };

  // Handle manual selection
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      await processAndUploadFile(e.target.files[0]);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const resetUploader = (e: React.MouseEvent) => {
    e.stopPropagation();
    setUploadedUrl(null);
    setFileName(null);
    setErrorMsg(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="space-y-2">
      <label className="text-[10px] tracking-widest uppercase text-[#0F2A1D]/60 block font-light">
        {label}
      </label>

      <div
        onDragEnter={handleDrag}
        onDragOver={handleDrag}
        onDragLeave={handleDrag}
        onDrop={handleDrop}
        onClick={triggerFileInput}
        className={`w-full min-h-[140px] border border-dashed rounded-sm flex flex-col items-center justify-center p-6 text-center cursor-pointer transition-all duration-300 relative group ${
          dragActive
            ? "border-[#C5A85A] bg-[#0F2A1D]/5"
            : "border-[#C5A85A]/30 hover:border-[#0F2A1D] hover:bg-[#F7F5F0]/50"
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
        />

        {isUploading ? (
          <div className="space-y-3 flex flex-col items-center justify-center">
            <RefreshCw className="w-6 h-6 text-[#C5A85A] animate-spin" />
            <div className="space-y-1">
              <p className="text-[10px] tracking-wider uppercase text-[#0F2A1D] font-light">
                Processing & Optimizing Image...
              </p>
              <p className="text-[9px] text-[#0F2A1D]/40 font-mono">
                {fileName}
              </p>
            </div>
          </div>
        ) : uploadedUrl ? (
          <div className="space-y-3 flex flex-col items-center justify-center">
            <CheckCircle className="w-7 h-7 text-[#0F2A1D]" />
            <div className="space-y-1">
              <p className="text-[10px] tracking-wider uppercase text-[#0F2A1D] font-medium">
                Upload & Compression Success
              </p>
              <p className="text-[9px] text-[#C5A85A] font-mono break-all max-w-xs px-2 line-clamp-1">
                {fileName}
              </p>
            </div>
            <button
              onClick={resetUploader}
              className="text-[8px] tracking-widest uppercase text-rose-600 hover:text-rose-800 transition-colors mt-1 border-b border-rose-200"
            >
              Change Photo
            </button>
          </div>
        ) : (
          <div className="space-y-3 flex flex-col items-center justify-center">
            <div className="w-10 h-10 rounded-full border border-[#C5A85A]/20 flex items-center justify-center bg-white text-[#C5A85A] group-hover:text-[#0F2A1D] group-hover:border-[#0F2A1D]/40 transition-colors">
              <UploadCloud className="w-5 h-5" />
            </div>
            
            <div className="space-y-1">
              <p className="text-[10px] tracking-wider uppercase text-[#0F2A1D] font-light">
                Drag & Drop Photo Here, or <span className="text-[#C5A85A] font-normal underline">Browse</span>
              </p>
              <p className="text-[8px] text-[#0F2A1D]/40 uppercase tracking-widest">
                Automated byte compression activated &bull; Max 20MB
              </p>
            </div>
          </div>
        )}

        {/* Error overlay alert */}
        {errorMsg && (
          <div className="absolute inset-x-2 bottom-2 bg-red-50 border border-red-200 rounded-xs p-2.5 flex items-start gap-2 text-left">
            <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
            <div className="space-y-0.5">
              <h4 className="text-[9px] font-bold text-red-800 uppercase tracking-wider">Storage Error</h4>
              <p className="text-[9px] text-red-700 font-light leading-snug">{errorMsg}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
