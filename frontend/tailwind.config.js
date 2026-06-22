/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#15191C',
        paper: '#F2F1EC',
        surface: '#FFFFFF',
        line: '#DEDBD3',
        signal: '#2563EB', // primary actions (updated to indigo)
        brass: '#A9792C', // secondary accent - price tags, markers
        success: '#3F6657', // sage - "available / for rent" state
        danger: '#B23A2E', // errors, destructive actions
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      borderRadius: {
        card: '2px',
      },
    },
  },
  plugins: [],
};
