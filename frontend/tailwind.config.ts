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
          DEFAULT: '#061035',
          500: '#0B1F5A',
          400: '#1A3480',
          300: '#2B4CAA',
          container: '#132050',
          foreground: '#FFFFFF',
        },
        secondary: {
          DEFAULT: '#8A6200',
          container: '#F0A500',
          foreground: '#000000',
        },
        accent: {
          DEFAULT: '#B5441A',
          light: '#E8773D',
          container: '#FCDBC8',
        },
        teal: {
          DEFAULT: '#0A5E4A',
          light: '#10856A',
          container: '#CAEDE4',
        },
        background: '#FAF0DF',
        surface: {
          DEFAULT: '#FAF0DF',
          container: '#EFE2C6',
          'container-low': '#F6EBD4',
          'container-high': '#E6D5B5',
        },
        'on-surface': {
          DEFAULT: '#12100A',
          variant: '#3A3520',
        },
        outline: {
          DEFAULT: '#6E6448',
          variant: '#BFB49A',
        },
        gold: {
          light: '#FFD055',
          DEFAULT: '#F0A500',
          dark: '#8A6200',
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
        'gold-gradient': 'linear-gradient(135deg, #FFD055 0%, #F0A500 55%, #FFD055 100%)',
        'teal-gradient': 'linear-gradient(135deg, #10856A 0%, #0A5E4A 100%)',
        'accent-gradient': 'linear-gradient(135deg, #E8773D 0%, #B5441A 100%)',
        'hero-overlay': 'linear-gradient(180deg, rgba(6,16,53,0.8) 0%, rgba(6,16,53,0.2) 55%, rgba(250,240,223,1) 100%)',
        'royal-gradient': 'linear-gradient(135deg, #061035 0%, #1A3480 50%, #061035 100%)',
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(6, 16, 53, 0.12)',
        'glass-lg': '0 20px 60px -10px rgba(6, 16, 53, 0.22)',
        'gold': '0 8px 28px -6px rgba(240, 165, 0, 0.55)',
        'gold-lg': '0 14px 48px -8px rgba(240, 165, 0, 0.7)',
        'teal': '0 8px 28px -6px rgba(10, 94, 74, 0.45)',
        'accent': '0 8px 28px -6px rgba(181, 68, 26, 0.4)',
        'primary': '0 8px 28px -6px rgba(6, 16, 53, 0.45)',
        'card': '0 2px 8px rgba(6,16,53,0.06), 0 12px 40px -8px rgba(6,16,53,0.12)',
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.6s ease-out forwards',
        'float': 'float 6s ease-in-out infinite',
        'shimmer': 'shimmer 2.5s linear infinite',
        'pulse-gold': 'pulseGold 2s ease-in-out infinite',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
        pulseGold: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(240,165,0,0.4)' },
          '50%': { boxShadow: '0 0 0 10px rgba(240,165,0,0)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
