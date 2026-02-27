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
            background: 'var(--background)',
            foreground: 'var(--foreground)',
            neonPurple: '#a855f7',
            neonPink: '#ec4899',
            neonCyan: '#06b6d4',
            panel: 'var(--panel)',
            panelBorder: 'var(--panel-border)',
            emerald: {
                50: 'rgb(var(--color-emerald-50) / <alpha-value>)',
                100: 'rgb(var(--color-emerald-100) / <alpha-value>)',
                200: 'rgb(var(--color-emerald-200) / <alpha-value>)',
                300: 'rgb(var(--color-emerald-300) / <alpha-value>)',
                400: 'rgb(var(--color-emerald-400) / <alpha-value>)',
                500: 'rgb(var(--color-emerald-500) / <alpha-value>)',
                600: 'rgb(var(--color-emerald-600) / <alpha-value>)',
                700: 'rgb(var(--color-emerald-700) / <alpha-value>)',
                800: 'rgb(var(--color-emerald-800) / <alpha-value>)',
                900: 'rgb(var(--color-emerald-900) / <alpha-value>)',
                950: 'rgb(var(--color-emerald-950) / <alpha-value>)',
            },
            green: {
                50: 'rgb(var(--color-green-50) / <alpha-value>)',
                100: 'rgb(var(--color-green-100) / <alpha-value>)',
                200: 'rgb(var(--color-green-200) / <alpha-value>)',
                300: 'rgb(var(--color-green-300) / <alpha-value>)',
                400: 'rgb(var(--color-green-400) / <alpha-value>)',
                500: 'rgb(var(--color-green-500) / <alpha-value>)',
                600: 'rgb(var(--color-green-600) / <alpha-value>)',
                700: 'rgb(var(--color-green-700) / <alpha-value>)',
                800: 'rgb(var(--color-green-800) / <alpha-value>)',
                900: 'rgb(var(--color-green-900) / <alpha-value>)',
                950: 'rgb(var(--color-green-950) / <alpha-value>)',
            }
        },
        boxShadow: {
            'neon-purple': '0 0 15px rgba(168, 85, 247, 0.5)',
            'neon-cyan': '0 0 15px rgba(6, 182, 212, 0.5)',
            'glass': '0 4px 30px rgba(0, 0, 0, 0.5)',
        },
        backgroundImage: {
            'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
            'cyber-gradient': 'linear-gradient(to right, #06b6d4, #a855f7, #ec4899)',
        },
        animation: {
            'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
            'float': 'float 6s ease-in-out infinite',
        },
        keyframes: {
            float: {
                '0%, 100%': { transform: 'translateY(0)' },
                '50%': { transform: 'translateY(-10px)' },
            }
        }
    },
  },
  plugins: [],
}
