import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Configuración para GitHub Pages
  base: process.env.NODE_ENV === 'production' ? '/Ocimacs/' : '/',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    // Generar sourcemaps para debugging
    sourcemap: true,
  },
})
