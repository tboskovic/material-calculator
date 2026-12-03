import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { nodePolyfills } from 'vite-plugin-node-polyfills'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), nodePolyfills({ include: ['buffer', 'stream', 'util'] })],
  optimizeDeps: {
    exclude: ['pdfjs-dist'],
  },
})
