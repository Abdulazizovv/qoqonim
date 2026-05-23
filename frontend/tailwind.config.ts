import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#000666',
          container: '#1A237E',
          foreground: '#FFFFFF',
        },
        secondary: {
          DEFAULT: '#705D00',
          container: '#FCD400',
          foreground: '#FFFFFF',
        },
        background: '#FFF9EC',
        surface: {
          DEFAULT: '#FFF9EC',
          container: '#F4EDDD',
          'container-low': '#FBF4E1',
          'container-high': '#EEE6D2',
        },
        'on-surface': {
          DEFAULT: '#1E1C12',
          variant: '#454652',
        },
        outline: {
          DEFAULT: '#7A7669',
          variant: '#C6C5D4',
        },
        gold: {
          light: '#FFD700',
          DEFAULT: '#E6C200',
          dark: '#705D00',
        },
      },
      fontFamily: {
        display: ['var(--font-playfair)', 'Playfair Display', 'serif'],
        body: ['var(--font-inter)', 'Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        '4xl': '2rem',
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #FFD700 0%, #E6C200 100%)',
        'hero-overlay':
          'linear-gradient(180deg, rgba(0,6,102,0.4) 0%, rgba(0,0,0,0) 50%, rgba(255,249,236,1) 100%)',
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(0, 6, 102, 0.12)',
        'gold': '0 8px 24px -8px rgba(230, 194, 0, 0.5)',
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.6s ease-out forwards',
        'float': 'float 6s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
