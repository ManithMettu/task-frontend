/**
 * Color System Constants
 * 
 * This file documents the color palette used throughout the application.
 * All colors are defined in tailwind.config.js and should be used via Tailwind classes.
 * 
 * Usage Examples:
 * - Primary button: className="bg-primary hover:bg-primary-light text-white"
 * - Secondary link: className="text-secondary hover:text-secondary-dark"
 * - Success message: className="bg-success-light text-success-dark"
 * - Danger button: className="bg-danger text-white hover:bg-danger-dark"
 * - Warning badge: className="bg-warning-light text-warning-dark"
 * - Neutral text: className="text-neutral"
 */

export const COLOR_PALETTE = {
  // Primary - Main brand color (Modern Indigo)
  primary: {
    DEFAULT: '#6366f1', // Modern indigo - vibrant and professional
    light: '#818cf8',   // Light indigo - for hover states
    dark: '#4f46e5',    // Dark indigo - for active states
    50: '#eef2ff',
    100: '#e0e7ff',
  },

  // Secondary - Accent color (Purple)
  secondary: {
    DEFAULT: '#8b5cf6', // Purple - elegant and eye-catching
    light: '#a78bfa',   // Light purple
    dark: '#7c3aed',    // Dark purple
  },

  // Success - Positive actions/states (Emerald Green)
  success: {
    DEFAULT: '#10b981',  // Emerald green - fresh and positive
    light: '#6ee7b7',    // Light emerald
    dark: '#059669',     // Dark emerald
  },

  // Danger - Destructive actions/errors (Rose Red)
  danger: {
    DEFAULT: '#f43f5e',  // Rose red - attention-grabbing but not harsh
    light: '#fda4af',    // Light rose
    dark: '#e11d48',     // Dark rose
  },

  // Warning - Caution/alerts (Amber)
  warning: {
    DEFAULT: '#f59e0b',  // Amber - warm and noticeable
    light: '#fbbf24',    // Light amber
    dark: '#d97706',     // Dark amber
  },

  // Neutral - General UI elements (Gray)
  neutral: {
    DEFAULT: '#6b7280',  // Gray - balanced and professional
    light: '#9ca3af',    // Light gray
    dark: '#4b5563',     // Dark gray
  },
} as const;

/**
 * Common Color Usage Patterns
 */
export const COLOR_USAGE = {
  // Buttons
  primaryButton: 'bg-primary hover:bg-primary-light text-white',
  secondaryButton: 'bg-secondary hover:bg-secondary-light text-white',
  dangerButton: 'bg-danger hover:bg-danger-dark text-white',
  neutralButton: 'bg-neutral hover:bg-neutral-dark text-white',

  // Links
  primaryLink: 'text-primary hover:text-primary-light',
  secondaryLink: 'text-secondary hover:text-secondary-dark',

  // Alerts/Messages
  errorAlert: 'bg-danger-light text-danger-dark',
  successAlert: 'bg-success-light text-success-dark',
  warningAlert: 'bg-warning-light text-warning-dark',

  // Badges/Tags
  primaryBadge: 'bg-primary-50 text-primary-dark',
  neutralBadge: 'bg-slate-100 text-slate-600',

  // Form inputs
  inputFocus: 'focus:border-primary focus:ring-1 focus:ring-primary',
} as const;
