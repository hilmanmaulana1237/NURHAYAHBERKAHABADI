import type { Config } from "tailwindcss";

interface ColorPalette {
  [key: string]: string | ColorPalette;
}

type TailwindPluginApi = {
  addBase: (base: Record<string, Record<string, string>>) => void;
  theme: (path: string) => ColorPalette;
};

/** @type {import('tailwindcss').Config} */
const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        backgroundAlt: "var(--background-alt)",
        "background-alt": "var(--background-alt)",
        brand: {
          tosca: "#B89551",
          darkTosca: "#92743D",
          gold: "#B89551",
          forest: "#0C1322",
          gray: "#767C88",
          black: "#0C1322",
        },
      },
    },
  },
  plugins: [addVariablesForColors],
};

function flattenColorPalette(colors: ColorPalette, prefix = ""): Record<string, string> {
  return Object.entries(colors).reduce<Record<string, string>>((acc, [key, value]) => {
    const colorKey = key === "DEFAULT" ? prefix : [prefix, key].filter(Boolean).join("-");

    if (typeof value === "string") {
      acc[colorKey] = value;
      return acc;
    }

    return {
      ...acc,
      ...flattenColorPalette(value, colorKey),
    };
  }, {});
}

function addVariablesForColors({ addBase, theme }: TailwindPluginApi) {
  const allColors = flattenColorPalette(theme("colors"));
  const newVars = Object.fromEntries(
    Object.entries(allColors)
      .filter(([, val]) => !val.startsWith("var("))
      .map(([key, val]) => [`--${key}`, val])
  );

  addBase({
    ":root": newVars,
  });
}

export default config;
