"use client";

import React, { useState, useEffect } from "react";

export interface ImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  width?: number | string;
  height?: number | string;
  fill?: boolean;
  priority?: boolean;
  placeholder?: "blur" | "empty";
  blurDataURL?: string;
  sizes?: string;
  quality?: number;
}

export default function Image({
  src,
  alt,
  width,
  height,
  fill,
  priority,
  placeholder,
  blurDataURL,
  sizes,
  quality,
  className = "",
  style,
  onLoad,
  ...rest
}: ImageProps) {
  const [isLoaded, setIsLoaded] = useState(false);

  // Progressive loading with blur fallback or simple shimmer
  const [showBlur, setShowBlur] = useState(placeholder === "blur");

  useEffect(() => {
    if (priority) {
      // High priority preloading
      const img = new window.Image();
      img.src = src;
    }
  }, [src, priority]);

  // Determine styling based on 'fill' or dimensions
  const containerStyle: React.CSSProperties = fill
    ? {
        position: "absolute",
        height: "100%",
        width: "100%",
        left: 0,
        top: 0,
        right: 0,
        bottom: 0,
      }
    : {
        position: "relative",
        display: "inline-block",
        width: width ? (typeof width === "number" ? `${width}px` : width) : undefined,
        height: height ? (typeof height === "number" ? `${height}px` : height) : undefined,
      };

  const imageStyle: React.CSSProperties = fill
    ? {
        position: "absolute",
        height: "100%",
        width: "100%",
        left: 0,
        top: 0,
        right: 0,
        bottom: 0,
        objectFit: "cover",
        ...style,
      }
    : {
        display: "block",
        width: "100%",
        height: "100%",
        ...style,
      };

  const handleImageLoad = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    setIsLoaded(true);
    setShowBlur(false);
    if (onLoad) {
      onLoad(e);
    }
  };

  return (
    <div style={containerStyle} className="overflow-hidden bg-[#F7F5F0]">
      {/* Luxury Blueprint & Shimmer Placeholder */}
      {!isLoaded && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-[#0F2A1D]/5 overflow-hidden">
          {/* Shimmer bar */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#C5A85A]/10 to-transparent animate-[shimmer_2s_infinite] -translate-x-full" />
          
          {/* Blueprint accent lines to maintain the architectural theme */}
          <div className="absolute inset-4 border border-[#C5A85A]/10 opacity-30 pointer-events-none"></div>
          
          {/* Subtle logo/icon fallback or blur background */}
          {showBlur && blurDataURL && (
            <div
              className="absolute inset-0 bg-cover bg-center filter blur-xl scale-110 transition-opacity duration-500"
              style={{ backgroundImage: `url(${blurDataURL})` }}
            />
          )}
        </div>
      )}

      <img
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        sizes={sizes}
        style={imageStyle}
        onLoad={handleImageLoad}
        className={`transition-all duration-700 ease-out ${
          isLoaded ? "opacity-100 scale-100 filter-none" : "opacity-0 scale-[1.02] filter blur-xs"
        } ${className}`}
        {...rest}
      />
    </div>
  );
}
