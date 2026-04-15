import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        agrilt: {
          bg: {
            primary: '#080908',
            surface: '#0f1110',
            elevated: '#161a17',
          },
          border: {
            subtle: 'rgba(255,255,255,0.06)',
            default: 'rgba(255,255,255,0.10)',
            emphasis: 'rgba(255,255,255,0.18)',
          },
          text: {
            primary: '#f1f5f0',
            secondary: '#8a9488',
            tertiary: '#4a5249',
          },
          accent: {
            green: '#4ade80',
            'green-dim': '#166534',
            amber: '#fbbf24',
            red: '#f87171',
          },
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-jetbrains)', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        label: ['11px', { lineHeight: '1.2', letterSpacing: '0.08em', fontWeight: '500' }],
      },
      letterSpacing: {
        display: '-0.03em',
        label: '0.08em',
      },
      lineHeight: {
        body: '1.6',
      },
      spacing: {
        '1u': '4px',
        '2u': '8px',
        '3u': '12px',
        '4u': '16px',
        '5u': '20px',
        '6u': '24px',
      },
      maxWidth: {
        content: '1280px',
      },
      backgroundImage: {
        'gradient-brand': 'linear-gradient(135deg, #4ade80 0%, #22c55e 100%)',
      },
      animation: {
        'shimmer': 'shimmer 2s infinite linear',
        'fade-in': 'fade-in 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
        'slide-up': 'slide-up 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
      },
      keyframes: {
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'slide-up': {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      transitionTimingFunction: {
        agrilt: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
};

export default config;
