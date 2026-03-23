import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        im: {
          navy:     '#0B1F3A',
          teal:     '#0A7B6C',
          'teal-lt':'#0D9E8A',
          gold:     '#C9963A',
          slate:    '#3D5166',
          mist:     '#F2F5F8',
          warm:     '#FDF8F2',
          aqua:     '#E6F7F5',
          mint:     '#B8EDE7',
          success:  '#2EAA72',
          warning:  '#E8A020',
          danger:   '#D94B3A',
          info:     '#2D7DD2',
        }
      },
      fontFamily: {
        serif: ['DM Serif Display', 'Georgia', 'serif'],
        sans:  ['DM Sans', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        'im-sm':  '6px',
        'im-md':  '8px',
        'im-lg':  '12px',
        'im-xl':  '16px',
      },
      keyframes: {
        fadeInUp: {
          from: { opacity: "0", transform: "translateY(10px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        scaleIn: {
          from: { opacity: "0", transform: "scale(0.95)" },
          to: { opacity: "1", transform: "scale(1)" },
        },
        slideInRight: {
          from: { opacity: "0", transform: "translateX(110%)" },
          to: { opacity: "1", transform: "translateX(0)" },
        },
        shimmer: {
          from: { backgroundPosition: "-400px 0" },
          to: { backgroundPosition: "400px 0" },
        },
      },
      animation: {
        'fade-up': 'fadeInUp 320ms ease-out',
        'fade': 'fadeIn 250ms ease-out',
        'scale': 'scaleIn 240ms cubic-bezier(0.34, 1.56, 0.64, 1)',
        'slide-right': 'slideInRight 300ms cubic-bezier(0.34, 1.56, 0.64, 1)',
        shimmer: 'shimmer 1.4s ease-in-out infinite',
      },
    }
  },
  plugins: [],
}

export default config
