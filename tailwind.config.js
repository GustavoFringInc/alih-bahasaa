/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        heading: ['"Space Grotesk"', 'Archivo Black', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        cream: '#FAFAF0',
        accent: {
          yellow: '#FFE500',
          pink: '#FF3EA5',
          blue: '#0066FF',
        },
      },
      boxShadow: {
        brutal: '4px 4px 0px #000',
        'brutal-sm': '2px 2px 0px #000',
        'brutal-lg': '6px 6px 0px #000',
        'brutal-pressed': '1px 1px 0px #000',
      },
      borderWidth: {
        '3': '3px',
      },
      rotate: {
        '2': '2deg',
        '3': '3deg',
        '-2': '-2deg',
        '-3': '-3deg',
      },
    },
  },
  plugins: [],
}
