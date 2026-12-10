/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./config/**/*.{js,jsx}",
    "./lib/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          crimson: "#C82323",
          "crimson-dark": "#8F1414",
          "crimson-light": "#FDF2F2",
          amber: "#E5A900",
          "amber-bright": "#F5B700",
          "amber-light": "#FEF9E7",
          charcoal: "#1C1D18",
          ink: "#11120E",
          slate: "#54554C",
          ivory: "#F8F7F4",
          sand: "#EFECE6",
          border: "#E6E3DC",
        },
      },
      fontFamily: {
        display: ["'Manrope'", "system-ui", "sans-serif"],
        sans: ["'DM Sans'", "system-ui", "sans-serif"],
      },
      boxShadow: {
        editorial: "0 24px 60px -20px rgba(17, 18, 14, 0.16)",
        subtle: "0 12px 32px -12px rgba(17, 18, 14, 0.08)",
        glow: "0 12px 32px -6px rgba(200, 35, 35, 0.32)",
      },
    },
  },
  plugins: [],
};
