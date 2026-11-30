/** @type {import('tailwindcss').Conf ig}*/
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        hoverColor: "#FFC000",
        brightColor: "#dd8036",
        backgroundColor: "#393737",
      },
      keyframes: {
        "call-pulse": {
          "0%": { boxShadow: "0 0 0 0 rgba(221, 128, 54, 0.6)" },
          "70%": { boxShadow: "0 0 0 16px rgba(221, 128, 54, 0)" },
          "100%": { boxShadow: "0 0 0 0 rgba(221, 128, 54, 0)" },
        },
      },
      animation: {
        "call-pulse": "call-pulse 2s infinite",
      },
    },
    screens: {
      'md': '640px',
      'lg': '1280px',
    },
  },
  plugins: [],
};
