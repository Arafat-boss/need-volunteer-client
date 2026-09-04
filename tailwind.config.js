/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: ['selector', '[data-theme="dark"]'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        display: ['Outfit', 'sans-serif'],
      },
    },
  },
  daisyui: {
    themes: [
      {
        light: {
          "primary": "#f97316",
          "primary-content": "#ffffff",
          "secondary": "#0284c7",
          "secondary-content": "#ffffff",
          "accent": "#10b981",
          "neutral": "#1e293b",
          "neutral-content": "#f8fafc",
          "base-100": "#ffffff",
          "base-200": "#f8fafc",
          "base-300": "#f1f5f9",
          "base-content": "#0f172a",
          "info": "#38bdf8",
          "success": "#22c55e",
          "warning": "#f59e0b",
          "error": "#ef4444",
        },
        dark: {
          "primary": "#fb923c",
          "primary-content": "#0f172a",
          "secondary": "#38bdf8",
          "secondary-content": "#0f172a",
          "accent": "#34d399",
          "neutral": "#1e293b",
          "neutral-content": "#f8fafc",
          "base-100": "#131c2e",
          "base-200": "#070b14",
          "base-300": "#1e2942",
          "base-content": "#f8fafc",
          "info": "#38bdf8",
          "success": "#22c55e",
          "warning": "#f59e0b",
          "error": "#f87171",
        },
      },
    ],
  },
  plugins: [
    require('daisyui'),
  ],
}


