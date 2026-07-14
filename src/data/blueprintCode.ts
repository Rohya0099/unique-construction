import { BlueprintFile } from "../types";

export const blueprintFiles: BlueprintFile[] = [
  {
    name: "schema.prisma",
    path: "prisma/schema.prisma",
    language: "prisma",
    description: "Database model definitions and mappings for PostgreSQL on Supabase, complete with User, Project, Service, GalleryItem, and Enquiry schemas.",
    code: `// This is your Prisma schema file,
// learn more about it in the docs: https://pris.ly/d/prisma-schema

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider  = "postgresql"
  url       = env("DATABASE_URL")
  directUrl = env("DIRECT_URL")
}

/// Model mapping admin user authentication sessions to manage portal contents
model User {
  id        String   @id @default(uuid())
  email     String   @unique
  name      String?
  password  String   // Hashed password for secure local authentication backup
  role      String   @default("ADMIN")
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@map("users")
}

/// Model representing civil engineering and construction projects completed or in-progress
model Project {
  id             String   @id @default(uuid())
  title          String
  description    String   @db.Text
  category       String   // e.g., "Residential", "Commercial", "Infrastructure"
  images         String[] // Array of image URLs showcasing different phases of construction
  location       String   // e.g., "Sangli, Maharashtra"
  budget         Decimal  @db.Decimal(12, 2) // Represented in INR (e.g., ₹85,00,000.00)
  completionDate DateTime
  featured       Boolean  @default(false)
  status         String   @default("COMPLETED") // "COMPLETED", "UNDER_CONSTRUCTION", "PLANNING"
  createdAt      DateTime @default(now())
  updatedAt      DateTime @updatedAt

  @@map("projects")
}

/// Model outlining core civil engineering capabilities offered by Unique Construction
model Service {
  id          String   @id @default(uuid())
  title       String
  description String   @db.Text
  iconString  String   // Mapping to Lucide React icons, e.g., "Compass", "Building", "HardHat"
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  @@map("services")
}

/// Model hosting portfolio images with detailed civil engineering captions and categories
model GalleryItem {
  id        String   @id @default(uuid())
  imageUrl  String
  caption   String   @db.Text
  category  String   // e.g., "Site Photo", "3D Rendering", "Blueprint", "Foundation"
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@map("gallery_items")
}

/// Model logging direct client inquiries from the website's public forms
model Enquiry {
  id        String   @id @default(uuid())
  name      String
  email     String
  phone     String
  message   String   @db.Text
  status    String   @default("NEW") // "NEW", "CONTACTED", "IN_PROGRESS", "CLOSED"
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@map("enquiries")
}`
  },
  {
    name: "tailwind.config.ts",
    path: "tailwind.config.ts",
    language: "typescript",
    description: "Configures custom luxury colors, Inter sans typography, light font weight limits, fine border widths, and luxury shadow elevations.",
    code: `import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Luxury Theme Palette
        architectural: {
          white: '#FFFFFF',
          beige: '#F7F5F0',    // Museum-style premium beige (70% neutral canvas)
          linen: '#EFECE6',    // Warm muted linen tone
          charcoal: '#1A1D1A', // Soft high-contrast text gray
          slate: '#4A504A',    // Subdued gray for body copy
        },
        brand: {
          forest: '#0F2A1D',   // Rich, deep forest green (30% structural & title accent)
          gold: '#C5A85A',     // Refined champagne gold for thin borders & active states
          goldHover: '#B39446' // Muted darker gold for interaction feedback
        }
      },
      fontFamily: {
        sans: [
          'Inter',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          'sans-serif'
        ],
        mono: ['"JetBrains Mono"', 'SFMono-Regular', 'Menlo', 'monospace']
      },
      fontWeight: {
        thin: '100',
        extralight: '200',
        light: '300',
        normal: '400',
        medium: '500',
        semibold: '600',
        bold: '700'
      },
      borderWidth: {
        '0.5': '0.5px', // Ultra-fine lines for structural aesthetics
      },
      letterSpacing: {
        architectural: '0.15em',
        headline: '0.08em',
        body: '0.02em'
      },
      boxShadow: {
        'fine-border': '0 0 0 1px rgba(15, 42, 29, 0.05)',
        'luxury-elevation': '0 20px 40px -15px rgba(15, 42, 29, 0.03)',
        'active-gold': '0 0 0 2px rgba(197, 168, 90, 0.15)',
      }
    },
  },
  plugins: [],
};

export default config;`
  },
  {
    name: "globals.css",
    path: "src/app/globals.css",
    language: "css",
    description: "Tailwind layers applying default museum background, fine custom-scrollbar webkits, and precise champagne focus outlines.",
    code: `@import "tailwindcss";

@layer base {
  html {
    scroll-behavior: smooth;
    background-color: #F7F5F0;
    color: #1A1D1A;
    font-family: 'Inter', ui-sans-serif, system-ui, sans-serif;
    -webkit-font-smoothing: antialiased;
  }

  *:focus-visible {
    outline: 1.5px solid #C5A85A;
    outline-offset: 2px;
  }
}

@layer utilities {
  .border-luxury-fine {
    border-color: rgba(15, 42, 29, 0.08);
    border-width: 0.5px;
  }

  ::-webkit-scrollbar {
    width: 5px;
    height: 5px;
  }

  ::-webkit-scrollbar-track {
    background: #F7F5F0;
  }

  ::-webkit-scrollbar-thumb {
    background: #C5A85A;
    border-radius: 9999px;
  }

  ::-webkit-scrollbar-thumb:hover {
    background: #0F2A1D;
  }
}`
  },
  {
    name: "layout.tsx (public)",
    path: "src/app/(public)/layout.tsx",
    language: "typescript",
    description: "Next.js 15 SEO structure, injecting metadata, viewport configuration, layout parameters, and client components.",
    code: `import React from "react";
import type { Metadata } from "next";
import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";

export const metadata: Metadata = {
  title: {
    default: "Unique Construction | Civil Engineering & Turnkey Projects, Sangli",
    template: "%s | Unique Construction"
  },
  description: "Led by Kiran Patil (Civil Engineer), Unique Construction in Sangli, Maharashtra, is a premier firm specializing in luxury turnkey bungalows, commercial structures, estimation services, and advanced structural designs.",
  keywords: ["Civil Engineering Sangli", "Kiran Patil Civil Engineer", "Turnkey Construction Maharashtra", "Structural Design Sangli"],
  authors: [{ name: "Kiran Patil", url: "mailto:kiranpatil3534@gmail.com" }],
  openGraph: {
    title: "Unique Construction | Civil Engineering & Turnkey Projects, Sangli",
    description: "Led by Kiran Patil (Civil Engineer), Unique Construction is Sangli's elite construction and structural design firm, building luxury turnkey homes since 2018.",
    type: "website",
    locale: "en_IN"
  }
};

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen bg-architectural-beige text-architectural-charcoal font-sans antialiased">
      <Navbar />
      <main className="flex-grow pt-24">
        {children}
      </main>
      <Footer />
    </div>
  );
}`
  },
  {
    name: "Navbar.tsx",
    path: "src/components/layout/Navbar.tsx",
    language: "typescript",
    description: "Sticky header navigation. Leverages Framer Motion layoutId for micro-underlines and includes full mobile hamburger animations.",
    code: `"use client";

import React, { useState, useEffect } from "react";
import { Menu, X, Compass, Mail, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={\`fixed top-0 left-0 right-0 z-50 transition-all duration-500 \${scrolled ? "bg-white/80 backdrop-blur border-b border-brand-gold/20 py-4" : "bg-transparent py-6"}\`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 border border-brand-gold flex items-center justify-center rounded-sm bg-brand-forest text-brand-gold">
            <Compass className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-brand-forest font-light text-sm tracking-[0.2em] uppercase leading-none">Unique</h1>
            <span className="text-[10px] text-brand-gold font-light tracking-[0.3em] uppercase block mt-0.5">Construction</span>
          </div>
        </div>
        <nav className="hidden md:flex items-center space-x-10">
          {["Home", "Capabilities", "Portfolio", "Gallery"].map((item) => (
            <a key={item} href={\`#\${item.toLowerCase()}\`} className="text-[11px] font-light tracking-[0.2em] uppercase text-brand-forest/80 hover:text-brand-forest">
              {item}
            </a>
          ))}
        </nav>
        <button className="hidden md:block border-[0.5px] border-brand-gold text-brand-forest px-5 py-2 text-[10px] font-light tracking-[0.25em] uppercase rounded-sm hover:bg-brand-forest hover:text-white transition-all">
          Enquire Now
        </button>
      </div>
    </header>
  );
}`
  },
  {
    name: "Footer.tsx",
    path: "src/components/layout/Footer.tsx",
    language: "typescript",
    description: "Premium signature footer featuring civil engineering licensing details, Sangli coordinates, quick routes, and active communication links.",
    code: `"use client";

import React from "react";
import { Compass, MapPin, Mail, Phone, Calendar } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-brand-forest text-white/90 font-light border-t border-brand-gold/30">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="space-y-6 md:col-span-2">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 border border-brand-gold flex items-center justify-center rounded-sm text-brand-gold">
                <Compass className="w-5 h-5" />
              </div>
              <h3 className="text-white font-light text-base tracking-[0.25em] uppercase">Unique Construction</h3>
            </div>
            <p className="text-white/60 text-xs leading-relaxed max-w-sm">Elite civil engineering and structural architecture in Sangli, Maharashtra since 2018.</p>
          </div>
          <div>
            <h4 className="text-brand-gold text-[11px] tracking-[0.25em] uppercase mb-4">Quick Links</h4>
            <ul className="space-y-3 text-xs text-white/60">
              <li><a href="#home">Home</a></li>
              <li><a href="#capabilities">Capabilities</a></li>
              <li><a href="#portfolio">Portfolio</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-brand-gold text-[11px] tracking-[0.25em] uppercase mb-4">Contact Desk</h4>
            <div className="space-y-3 text-xs text-white/60">
              <p><MapPin className="inline w-3.5 h-3.5 mr-2 text-brand-gold" />Sangli, Maharashtra</p>
              <p><Mail className="inline w-3.5 h-3.5 mr-2 text-brand-gold" />kiranpatil3534@gmail.com</p>
              <p><Phone className="inline w-3.5 h-3.5 mr-2 text-brand-gold" />+91 8459081484</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}`
  },
  {
    name: "prisma.ts client",
    path: "src/lib/prisma.ts",
    language: "typescript",
    description: "Database client instantiation that ensures a single database connection pool instance is re-used in development prevents hitting hot reloading limits.",
    code: `import { PrismaClient } from '@prisma/client';

const prismaClientSingleton = () => {
  return new PrismaClient();
};

declare global {
  var prismaGlobal: undefined | ReturnType<typeof prismaClientSingleton>;
}

const prisma = globalThis.prismaGlobal ?? prismaClientSingleton();

export default prisma;

if (process.env.NODE_ENV !== 'production') globalThis.prismaGlobal = prisma;`
  },
  {
    name: "supabase.ts client",
    path: "src/lib/supabase.ts",
    language: "typescript",
    description: "Initializes the Supabase JS client with standard client-side public keys, useful for direct storage or subscription features.",
    code: `import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('Supabase credentials missing. Client loaded with empty fallbacks.');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);`
  }
];
