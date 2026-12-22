import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base: './' permite publicar la carpeta dist en cualquier subcarpeta
// (GitHub Pages, Netlify, Vercel o un hosting tradicional) sin cambiar rutas.
export default defineConfig({
  base: './',
  plugins: [react()],
})
