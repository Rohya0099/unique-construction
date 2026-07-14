import type { Config } from 'tailwindcss';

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
          '"Segoe UI"',
          'Roboto',
          '"Helvetica Neue"',
          'Arial',
          'sans-serif'
        ],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace']
      },
      fontWeight: {
        // Custom light weights to discourage heavy chunkey layout styles
        thin: '100',
        hairline: '100',
        extralight: '200',
        light: '300',
        normal: '400',
        medium: '500',
        semibold: '600', // Cap at 600 for clean layouts
        bold: '700'
      },
      borderWidth: {
        '0.5': '0.5px', // Ultra-fine borders for luxury high-end dividers
      },
      letterSpacing: {
        architectural: '0.15em', // Spacious luxury title tracking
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

export default config;
