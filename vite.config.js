import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3001,
    proxy: {
      // NOTE: `/v1` is a RESERVED prefix for NaraRouter traffic. Don't add
      // app-internal routes that start with `/v1/*` later (analytics,
      // internal API stubs, etc.) — they'll silently get forwarded to the
      // translation API instead of being handled by your app.
      '/v1': {
        target: 'https://router.bynara.id',
        changeOrigin: true,
        secure: true,
      },
    },
  },
})
