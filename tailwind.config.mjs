/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}',
  ],
  theme: {
    extend: {
      colors: {
        sky: '#2672d6',
        deep: '#0b2a5c',
        ink: '#0b1f42',
        sun: '#ffc530',
        coral: '#ff5a4f',
      },
      fontFamily: {
        display: ['"Lilita One"', '"Arial Black"', 'sans-serif'],
        sans: ['"Nunito Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
