/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#F8FAFC',
        navy: {
          950: '#070C16',
          900: '#0B1220',
          800: '#0F172A',
          700: '#1E293B',
        },
        pcb: {
          amber: '#D97706',
          gold: '#F59E0B',
          glow: '#FBBF24',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      backgroundImage: {
        'dot-grid': 'radial-gradient(rgba(148, 163, 184, 0.22) 1px, transparent 1px)',
        'dot-grid-dark': 'radial-gradient(rgba(245, 158, 11, 0.16) 1px, transparent 1px)',
      },
      backgroundSize: {
        'grid-24': '24px 24px',
      },
    },
  },
  plugins: [],
};
