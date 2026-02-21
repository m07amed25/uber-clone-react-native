/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      fontFamily: {
        Jakarta: ["Jakarta-Regular", "sans-serif"],
        JakartaBold: ["Jakarta-Bold", "sans-serif"],
        JakartaBoldItalic: ["Jakarta-BoldItalic", "sans-serif"],
        JakartaExtraBold: ["Jakarta-ExtraBold", "sans-serif"],
        JakartaExtraBoldItalic: ["Jakarta-ExtraBoldItalic", "sans-serif"],
        JakartaExtraLight: ["Jakarta-ExtraLight", "sans-serif"],
        JakartaExtraLightItalic: ["Jakarta-ExtraLightItalic", "sans-serif"],
        JakartaItalic: ["Jakarta-Italic", "sans-serif"],
        JakartaLight: ["Jakarta-Light", "sans-serif"],
        JakartaLightItalic: ["Jakarta-LightItalic", "sans-serif"],
        JakartaMedium: ["Jakarta-Medium", "sans-serif"],
        JakartaMediumItalic: ["Jakarta-MediumItalic", "sans-serif"],
        JakartaSemiBold: ["Jakarta-SemiBold", "sans-serif"],
        JakartaSemiBoldItalic: ["Jakarta-SemiBoldItalic", "sans-serif"],
      },
    },
  },
  plugins: [],
};
