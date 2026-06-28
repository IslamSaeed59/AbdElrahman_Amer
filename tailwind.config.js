/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "background": "#050505",
        "surface": "#0a0a0a",
        "surface-dim": "#080808",
        "surface-bright": "#1a1a1a",
        "surface-container-lowest": "#030303",
        "surface-container-low": "#0e0e0e",
        "surface-container": "#121212",
        "surface-container-high": "#1a1a1a",
        "surface-container-highest": "#222222",
        "on-surface": "#e4e4e7",
        "on-surface-variant": "#a1a1aa",
        "on-background": "#e4e4e7",
        "primary": "#22d3ee",          // Cyan
        "primary-container": "#0e7490",
        "on-primary": "#050505",
        "on-primary-container": "#cffafe",
        "secondary": "#67e8f9",        // Light Cyan
        "secondary-container": "#155e75",
        "on-secondary": "#050505",
        "on-secondary-container": "#cffafe",
        "tertiary": "#a5f3fc",         // Pale Cyan
        "outline": "#3f3f46",
        "outline-variant": "#27272a",
        "inverse-surface": "#e4e4e7",
        "inverse-on-surface": "#18181b",
        "inverse-primary": "#0e7490",
        "surface-tint": "#22d3ee",
        "error": "#fca5a5",
        "error-container": "#7f1d1d",
        "on-error": "#450a0a",
        "on-error-container": "#fecaca",
      },
      borderRadius: {
        "DEFAULT": "0.125rem",
        "lg": "0.25rem",
        "xl": "0.5rem",
        "full": "0.75rem"
      },
      spacing: {
        "margin-mobile": "20px",
        "container-max": "1280px",
        "margin-desktop": "80px",
        "gutter-desktop": "24px",
        "unit": "4px"
      },
      fontFamily: {
        "headline-lg": ["Space Grotesk"],
        "body-md": ["Inter"],
        "headline-md": ["Space Grotesk"],
        "headline-lg-mobile": ["Space Grotesk"],
        "label-sm": ["JetBrains Mono"],
        "body-lg": ["Inter"],
        "display-lg": ["Space Grotesk"]
      },
      fontSize: {
        "headline-lg": ["40px", {"lineHeight": "48px", "letterSpacing": "-0.01em", "fontWeight": "700"}],
        "body-md": ["16px", {"lineHeight": "24px", "fontWeight": "400"}],
        "headline-md": ["24px", {"lineHeight": "32px", "fontWeight": "600"}],
        "headline-lg-mobile": ["32px", {"lineHeight": "40px", "fontWeight": "700"}],
        "label-sm": ["12px", {"lineHeight": "16px", "letterSpacing": "0.05em", "fontWeight": "500"}],
        "body-lg": ["18px", {"lineHeight": "28px", "fontWeight": "400"}],
        "display-lg": ["64px", {"lineHeight": "72px", "letterSpacing": "-0.02em", "fontWeight": "700"}]
      }
    },
  },
  plugins: [],
}
