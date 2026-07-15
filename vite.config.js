import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3001,
    // NOTE: translation calls go through `/api/translate` — a Vercel
    // Serverless Function (see api/translate.js). In production Vercel
    // routes /api/* to the function automatically. For local dev run
    // Vite as usual; the /api/translate route is handled by `vercel dev`
    // which reads NARAROUTER_API_KEY from .env.local. No /v1 upstream
    // proxy is needed anymore.
  },
})
