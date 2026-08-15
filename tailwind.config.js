/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        peg: {
          bg: '#1E222B',
          panel: '#262B36',
          panelLight: '#2E3442',
          line: '#3A4150',
        },
        paper: {
          DEFAULT: '#F5EFE1',
          dim: '#EAE2CE',
          ink: '#2B2620',
        },
        brass: {
          DEFAULT: '#C0964B',
          dim: '#8F7038',
        },
        rust: '#C1603F',
        mustard: '#D3A84C',
        teal: '#5E8C7C',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      boxShadow: {
        card: '0 2px 4px rgba(0,0,0,0.35), 0 8px 16px -6px rgba(0,0,0,0.4)',
        cardLift: '0 10px 20px rgba(0,0,0,0.5), 0 20px 40px -12px rgba(0,0,0,0.55)',
      },
      backgroundImage: {
        pegboard:
          'radial-gradient(circle, rgba(255,255,255,0.05) 1px, transparent 1.5px)',
      },
      backgroundSize: {
        pegboard: '22px 22px',
      },
    },
  },
  plugins: [],
}
