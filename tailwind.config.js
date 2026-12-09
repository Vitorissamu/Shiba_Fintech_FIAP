module.exports = {
  content: ["./index.html"],
  corePlugins: { preflight: false, backgroundOpacity: false, textOpacity: false, borderOpacity: false },
  theme: {
    extend: {
      colors: {
        shiba: { bg: "#FBF9F8", dark: "#3F2610", sand: "#F3EEE8", brown: "#8A4A0C", star: "#E48B3E", ink: "#2A1E16", muted: "#7B706A", line: "#E4DEDA" },
      },
      fontFamily: { sans: ["Inter", "system-ui", "-apple-system", "Segoe UI", "Roboto", "Helvetica Neue", "Arial", "sans-serif"] },
    },
  },
  plugins: [],
};
