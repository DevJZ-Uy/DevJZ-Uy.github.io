/** Configuración de Tailwind. Si cambias clases en index.html, vuelve a generar css/styles.css (ver LEEME.md). */
module.exports = {
  content: ['./index.html'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Consolas', 'monospace'],
      },
      colors: {
        dark: { 950: '#06090e', 900: '#0b0f17', 800: '#111827', 700: '#1e293b' },
        accent: { emerald: '#10b981', cyan: '#06b6d4' },
      },
    },
  },
  plugins: [],
};
