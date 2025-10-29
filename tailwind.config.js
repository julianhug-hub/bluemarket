/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    container: { center: true, padding: "1rem" },
    extend: {
      colors: {
        ink: "#0b1020",
        brand: {
          50: "#f7f6ff",
          100: "#eeeaff",
          200: "#d9d0ff",
          300: "#b9a7ff",
          400: "#9a80ff",
          500: "#8258ff",
          600: "#6b3dff",
          700: "#5b33ea",
          800: "#472ab5",
          900: "#37228c",
        },
        accent: "#00e5ff",
      },
      boxShadow: {
        glow: "0 0 30px rgba(0,229,255,.28), 0 0 60px rgba(130,88,255,.22)",
      },
      backgroundImage: {
        'grid': 'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)',
      },
      backgroundSize: {
        'grid': '24px 24px',
      },
    },
  },
  plugins: [],
}
