import React from "react";
import type { Metadata } from "next";
import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";

export const metadata: Metadata = {
  title: {
    default: "Unique Construction | Civil Engineering & Turnkey Projects, Sangli",
    template: "%s | Unique Construction"
  },
  description: "Led by Kiran Patil (Civil Engineer), Unique Construction in Sangli, Maharashtra, is a premier firm specializing in luxury turnkey bungalows, commercial structures, estimation services, and advanced structural designs.",
  keywords: [
    "Civil Engineering Sangli",
    "Unique Construction Sangli",
    "Kiran Patil Civil Engineer",
    "Turnkey Construction Maharashtra",
    "Bungalow Builders Sangli",
    "Structural Design Sangli",
    "Construction Company Sangli",
    "Best Builder Sangli"
  ],
  authors: [{ name: "Kiran Patil", url: "mailto:kiranpatil3534@gmail.com" }],
  creator: "Unique Construction",
  publisher: "Unique Construction",
  formatDetection: {
    email: false,
    address: true,
    telephone: true,
  },
  openGraph: {
    title: "Unique Construction | Civil Engineering & Turnkey Projects, Sangli",
    description: "Led by Kiran Patil (Civil Engineer), Unique Construction is Sangli's elite construction and structural design firm, building luxury turnkey homes and commercial spaces since 2018.",
    url: "https://uniqueconstruction.in",
    siteName: "Unique Construction",
    locale: "en_IN",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ConstructionBusiness",
    "name": "Unique Construction",
    "image": "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80",
    "description": "Led by Kiran Patil (Civil Engineer), Unique Construction in Sangli, Maharashtra is a premier firm specializing in luxury turnkey bungalows, commercial structures, estimation services, and advanced structural designs.",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Near Vishrambag",
      "addressLocality": "Sangli",
      "addressRegion": "Maharashtra",
      "postalCode": "416416",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "16.8524",
      "longitude": "74.5815"
    },
    "url": "https://uniqueconstruction.in",
    "telephone": "+918459081484",
    "email": "kiranpatil3534@gmail.com",
    "priceRange": "₹₹₹",
    "founder": {
      "@type": "Person",
      "name": "Kiran Patil",
      "jobTitle": "Civil Engineer"
    },
    "foundingDate": "2018"
  };

  return (
    <div className="flex flex-col min-h-screen bg-architectural-beige text-architectural-charcoal font-sans antialiased">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* Client-safe Sticky Navigation Header */}
      <Navbar />
      
      {/* Main Structural Layout Content */}
      <main className="flex-grow pt-24">
        {children}
      </main>
      
      {/* Refined Brand Footer */}
      <Footer />
    </div>
  );
}
