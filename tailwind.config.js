/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(260, 75%, 50%)',
        secondary: 'hsl(220, 75%, 60%)',
        background: 'hsl(240, 10%, 95%)',
        surface: 'hsl(0, 0%, 100%)',
        text: 'hsl(220, 15%, 25%)',
        border: 'hsl(220, 13%, 91%)',
        input: 'hsl(220, 13%, 91%)',
        ring: 'hsl(260, 75%, 50%)',
        foreground: 'hsl(220, 15%, 25%)',
        muted: 'hsl(220, 14%, 96%)',
        'muted-foreground': 'hsl(220, 8%, 46%)',
        popover: 'hsl(0, 0%, 100%)',
        'popover-foreground': 'hsl(220, 15%, 25%)',
        card: 'hsl(0, 0%, 100%)',
        'card-foreground': 'hsl(220, 15%, 25%)',
        accent: 'hsl(220, 14%, 96%)',
        'accent-foreground': 'hsl(220, 9%, 46%)',
        destructive: 'hsl(0, 84%, 60%)',
        'destructive-foreground': 'hsl(210, 40%, 98%)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display': ['3rem', { lineHeight: '1.2', fontWeight: '700' }],
        'heading': ['1.5rem', { lineHeight: '1.3', fontWeight: '600' }],
        'body': ['1rem', { lineHeight: '1.6', fontWeight: '400' }],
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
      },
      spacing: {
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
      },
      boxShadow: {
        'card': '0 5px 15px hsla(220, 15%, 25%, 0.1)',
      },
      animation: {
        'fade-in': 'fadeIn 200ms ease-in-out',
        'slide-up': 'slideUp 200ms ease-in-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}