/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        lmsfontend: {
          primary_color: "#FDF8EE",
          secondary_color: "#8AD085",
          tersiary_color: "#FF7426",
          forth_color: "#050C26",
          fifth_color: "#8AD085",
        },
      },
      boxShadow: {
        lmsShadow: "rgba(0, 0, 0, 0.56) 0px 22px 70px 4px",
        second_shadow: "rgba(0, 0, 0, 0.35) 0px 5px 15px",
      },
      dropShadow: {
        text_shadow: "2px 7px 5px rgba(0, 0, 0, 0.3)",
      },
    },
  },
  plugins: [],
};
