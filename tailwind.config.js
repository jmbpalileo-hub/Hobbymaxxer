/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}',
  ],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        brand: {
          primary:     '#1A3C2E',
          dark:        '#0D2018',
          light:       '#D9EFE3',
          accent:      '#52B788',
          accentLight: '#D1FAE5',
          coral:       '#E85D3A',
          coralBg:     '#FEF0EC',
          page:        '#F7F9F7',
          mist:        '#E2EAE4',
          ghost:       '#7F9E84',
        },
        status: {
          warn:     '#D97706',
          warnBg:   '#FEF3C7',
          danger:   '#DC2626',
          dangerBg: '#FEE2E2',
        },
      },
    },
  },
  plugins: [],
};
