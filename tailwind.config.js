/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      colors: {
        brand: {
          primary: '#1769AA',
          primaryHover: '#125488',
          dark: '#172B3A',
          bg: '#FFFFFF',
          surface: '#F5F7FA',
          border: '#E1E5EA',
          text: '#252B33',
          muted: '#6B7280',
          success: '#198754',
          error: '#DC3545',
        },
      },
    },
  },
  plugins: [],
};
