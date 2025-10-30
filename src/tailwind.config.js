/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./App.{js,jsx,ts,tsx}",
    "./app/**/*.{js,jsx,ts,tsx}",
    "./pages/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "hsl(0 0% 100%)",
        foreground: "hsl(210 17% 15%)",
        primary: "hsl(180 65% 48%)",
        "primary-light": "hsl(180 55% 65%)",
        "primary-dark": "hsl(180 70% 35%)",
        secondary: "hsl(16 85% 65%)",
        accent: "hsl(140 50% 55%)",
        muted: "hsl(210 20% 96%)",
        destructive: "hsl(0 75% 55%)",
        success: "hsl(140 60% 50%)",
        warning: "hsl(38 92% 50%)",
      },
      borderRadius: {
        lg: "0.75rem",
      },
      boxShadow: {
        sm: "0 2px 8px hsla(210, 15%, 15%, 0.08)",
        md: "0 4px 16px hsla(210, 15%, 15%, 0.12)",
        lg: "0 8px 24px hsla(210, 15%, 15%, 0.16)",
      },
    },
  },
  plugins: [],
};
