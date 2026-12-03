import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Temporary config used only by the SSR smoke test.
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist-ssr',
    ssr: 'src/ssr-smoke.jsx',
    emptyOutDir: true,
  },
})
