/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        legal: {
          50: '#f0f7ff',
          100: '#e0effe',
          200: '#bae0fd',
          300: '#7cc8fd',
          400: '#36aafd',
          500: '#2563eb', // Primary Blue
          600: '#1d4ed8',
          700: '#1e40af',
          800: '#1e3a8a', // Deep Navy
          900: '#0f172a', // Text Primary
          950: '#0b0f19',
        },
        gold: {
          400: '#facc15',
          500: '#d4af37', // Accent Legal Gold
          600: '#ca8a04',
        },
        surface: {
          light: '#FFFFFF',
          secondary: '#F8FAFC',
          dark: '#0F172A',
          darkSecondary: '#1E293B'
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'soft-sm': '0 2px 8px -2px rgba(15, 23, 42, 0.05)',
        'soft-md': '0 8px 24px -4px rgba(15, 23, 42, 0.08)',
        'soft-lg': '0 16px 32px -8px rgba(15, 23, 42, 0.12)',
        'soft-xl': '0 24px 48px -12px rgba(15, 23, 42, 0.15)',
        'glass': '0 8px 32px 0 rgba(37, 99, 235, 0.06)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.25rem',
      }
    },
  },
  plugins: [],
}
