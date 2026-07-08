import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#FFFFFF',
        ivory: '#FAF8F5',
        ink: '#1A1A1A',
        border: '#E5E7EB',
        gold: {
          50: '#fdf9ec',
          100: '#faf0c9',
          200: '#f3dfa0',
          300: '#e8c86a',
          400: '#d8b13a',
          500: '#c9a227',
          600: '#a9811f',
          700: '#86651d',
          800: '#61491a',
          900: '#3f2f11'
        },
        emerald: {
          50: '#effcfb',
          100: '#d6f7f2',
          200: '#acece3',
          300: '#74ddd1',
          400: '#39c2b4',
          500: '#0f766e',
          600: '#0f645d',
          700: '#11524d',
          800: '#123f3d',
          900: '#0d2a28'
        }
      },
      boxShadow: {
        luxury: '0 22px 60px rgba(17, 24, 39, 0.08)',
        glow: '0 0 0 1px rgba(201, 162, 39, 0.16), 0 18px 40px rgba(201, 162, 39, 0.12)'
      },
      backgroundImage: {
        'luxury-gradient': 'linear-gradient(135deg, #ffffff 0%, #faf8f5 42%, #ffffff 100%)',
        'gem-gradient': 'radial-gradient(circle at top left, rgba(201, 162, 39, 0.08), transparent 35%), radial-gradient(circle at bottom right, rgba(15, 118, 110, 0.08), transparent 35%)'
      },
      fontFamily: {
        display: ['Playfair Display', 'Georgia', 'serif'],
        body: ['Inter', 'ui-sans-serif', 'system-ui']
      }
    }
  },
  plugins: []
};

export default config;
