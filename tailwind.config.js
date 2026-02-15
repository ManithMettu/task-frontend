/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  safelist: [
    { 
      pattern: /(bg|text|border|ring)-(primary|secondary|success|danger|warning|neutral)(-light|-dark|-50|-100)?/,
      variants: ['hover', 'focus'],
    },
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['DM Sans', 'system-ui', 'sans-serif'],
      },
      colors: {
        primary: {
          DEFAULT: '#6366f1', // Modern indigo
          light: '#818cf8',   // Light indigo
          dark: '#4f46e5',    // Dark indigo
          50: '#eef2ff',
          100: '#e0e7ff',
        },
        secondary: {
          DEFAULT: '#8b5cf6', // Purple
          light: '#a78bfa',   // Light purple
          dark: '#7c3aed',    // Dark purple
        },
        success: {
          DEFAULT: '#10b981',  // Emerald green
          light: '#6ee7b7',    // Light emerald
          dark: '#059669',     // Dark emerald
        },
        danger: {
          DEFAULT: '#f43f5e',  // Rose red
          light: '#fda4af',    // Light rose
          dark: '#e11d48',     // Dark rose
        },
        warning: {
          DEFAULT: '#f59e0b',  // Amber
          light: '#fbbf24',    // Light amber
          dark: '#d97706',     // Dark amber
        },
        neutral: {
          DEFAULT: '#6b7280',  // Gray
          light: '#9ca3af',    // Light gray
          dark: '#4b5563',     // Dark gray
        },
      },
    },
  },
  plugins: [],
};
