/** @type {import('tailwindcss').Config} */
export default {
    content: [
      "./index.html",
      "./src/**/*.{js,jsx,ts,tsx}",
    ],
    theme: {
      extend: {
        backgroundImage: {
          romantic:
            "linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)",
        },
        colors: {
          roseGold: "#d4af37",
        },
      },
    },
    plugins: [],
  };
  