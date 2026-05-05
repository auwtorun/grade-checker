/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Sora', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        bg:       '#0d0f18',
        surface:  '#141720',
        surface2: '#1c1f2e',
        surface3: '#232840',
        border:   '#2a2f48',
        accent:   '#5b8def',
        green:    '#1fd6a0',
        red:      '#f05a78',
        amber:    '#f5a623',
        muted:    '#6b7299',
        text:     '#dde3f8',
      },
      borderRadius: {
        xl2: '16px',
        xl3: '20px',
      },
      animation: {
        'fade-up':   'fadeUp 0.3s ease forwards',
        'fade-in':   'fadeIn 0.25s ease forwards',
        'pop':       'pop 0.15s ease forwards',
      },
      keyframes: {
        fadeUp:  { from: { opacity: 0, transform: 'translateY(10px)' }, to: { opacity: 1, transform: 'translateY(0)' } },
        fadeIn:  { from: { opacity: 0 }, to: { opacity: 1 } },
        pop:     { '0%': { transform: 'scale(0.9)' }, '60%': { transform: 'scale(1.05)' }, '100%': { transform: 'scale(1)' } },
      },
    },
  },
  plugins: [],
}
