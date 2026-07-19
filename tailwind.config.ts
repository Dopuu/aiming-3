import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    letterSpacing: {
      normal: "0px",
      wide: "6px",
    },
    extend: {
      backgroundImage: (theme) => ({
        "hero-pattern": "url('/bgImg.gif')",
      }),
      fontSize: {
        "h1": ["40px", "40px"],
        "h1-sm": ["56px", "64px"],
        "h1-md": ["80px", "88px"],
        "h1-lg": ["114px", "120px"],

        "h2": ["36px", "40px"],
        "h2-sm": ["48px", "56px"],
        "h2-md": ["64px", "72px"],
        "h2-lg": ["72px", "80px"],

        "h3": ["26px", "28px"],
        "h3-sm": ["32px", "40px"],
        "h3-md": ["40px", "48px"],
        "h3-lg": ["48px", "56px"],

        "h4": ["24px", "28px"],
        "h4-sm": ["28px", "32px"],
        "h4-md": ["30px", "34px"],
        "h4-lg": ["32px", "40px"],

        "h5": ["18px", "24px"],
        "h5-sm": ["20px", "26px"],
        "h5-md": ["22px", "28px"],
        "h5-lg": ["24px", "32px"],

        "h6": ["16px", "22px"],
        "h6-sm": ["18px", "24px"],
        "h6-md": ["20px", "26px"],
        "h6-lg": ["20px", "28px"],

        "intro": ["22px", "40px"],
        "intro-sm": ["28px", "48px"],
        "intro-md": ["32px", "56px"],
        "intro-lg": ["40px", "72px"],

        "paragraph-lg": ["18px", "24px"],
        "paragraph-lg-sm": ["20px", "26px"],
        "paragraph-lg-md": ["22px", "28px"],
        "paragraph-lg-lg": ["24px", "32px"],

        "paragraph-regular": ["16px", "22px"],
        "paragraph-regular-sm": ["18px", "24px"],
        "paragraph-regular-md": ["20px", "26px"],
        "paragraph-regular-lg": ["20px", "26px"],

        "paragraph-small": ["14px", "20px"],
        "paragraph-small-sm": ["16px", "22px"],
        "paragraph-small-md": ["16px", "22px"],
        "paragraph-small-lg": ["16px", "22px"],
      },
      colors: {
        base: {
          white: "#fff",
          black: "#000",
        },
        primary: {
          lightest: "#FFEBED",
          lighter: "#F8867F",
          main: "#ff3530",
          darker: "#c23436",
          darkest: "#330006",
        },
        neutral: {
          50: "#f9f9fb",
          100: "#f0f0f3",
          200: "#e0e1e6",
          300: "#d9d9e0",
          400: "#cdced6 ",
          500: "#b9bbc6",
          600: "#8b8d98",
          700: "#80838d",
          800: "#60646c",
          900: "#1c2024",
        },
        linear_gd: {
          0: "#fff",
          100: "#330006",
        },
      },
    },
  },
  plugins: [],
};
export default config;
