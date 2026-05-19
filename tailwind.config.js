/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "neon-pink": "#ff2d78",
        "neon-purple": "#b224ef",
        "neon-blue": "#00d4ff",
        "neon-gold": "#ffd700",
        dark: "#020208",
        dark2: "#080818",
        dark3: "#0d0d2b",
      },
      fontFamily: {
        cormorant: ["Cormorant Garamond", "serif"],
        rajdhani: ["Rajdhani", "sans-serif"],
        grotesk: ["Space Grotesk", "sans-serif"],
      },
      animation: {
        heartbeat: "heartbeat 1.5s ease-in-out infinite",
        floatUp: "floatUp 10s linear infinite",
        rotateBorder: "rotateBorder 3s linear infinite",
        shimmer: "shimmer 3s linear infinite",
        fadeInUp: "fadeInUp 0.8s ease forwards",
        bounce2: "bounce2 2s infinite",
      },
      keyframes: {
        heartbeat: {
          "0%,100%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.15)" },
        },
        floatUp: {
          "0%": { opacity: 0, transform: "translateY(100vh) scale(0.5)" },
          "10%": { opacity: 0.6 },
          "90%": { opacity: 0.2 },
          "100%": { opacity: 0, transform: "translateY(-100px) scale(1) rotate(360deg)" },
        },
        rotateBorder: {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
        shimmer: {
          from: { backgroundPosition: "-200% 0" },
          to: { backgroundPosition: "200% 0" },
        },
        fadeInUp: {
          from: { opacity: 0, transform: "translateY(30px)" },
          to: { opacity: 1, transform: "translateY(0)" },
        },
        bounce2: {
          "0%,100%": { transform: "translateX(-50%) translateY(0)" },
          "50%": { transform: "translateX(-50%) translateY(-10px)" },
        },
      },
    },
  },
  plugins: [],
};
