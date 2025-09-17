/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(220 20% 98%)',
        accent: 'hsl(170 70% 45%)',
        danger: 'hsl(10 80% 50%)',
        primary: 'hsl(220 80% 50%)',
        success: 'hsl(140 60% 45%)',
        surface: 'hsl(220 20% 100%)',
        warning: 'hsl(40 90% 50%)',
        textPrimary: 'hsl(220 10% 20%)',
        textSecondary: 'hsl(220 10% 40%)',
        dark: {
          bg: 'hsl(220 20% 8%)',
          surface: 'hsl(220 20% 12%)',
          surfaceHover: 'hsl(220 20% 16%)',
          border: 'hsl(220 20% 20%)',
          textPrimary: 'hsl(220 20% 95%)',
          textSecondary: 'hsl(220 20% 70%)',
        }
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
        'xl': '20px',
      },
      spacing: {
        'sm': '4px',
        'md': '8px',
        'lg': '16px',
        'xl': '24px',
        'xxl': '32px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(220, 10%, 10%, 0.1)',
        'modal': '0 16px 32px hsla(220, 10%, 10%, 0.15)',
        'dark-card': '0 4px 12px hsla(220, 10%, 0%, 0.3)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
  darkMode: 'class',
}