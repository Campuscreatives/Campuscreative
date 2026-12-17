import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * SSR build configuration.
 *
 * Produces two outputs in dist-ssr/:
 *   entry-server.js  — the prerender entry used by scripts/prerender.mjs
 *   ssr-smoke.js     — the smoke-test runner (npm run smoke)
 *
 * Run as: vite build --config vite.ssr.config.js
 */
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist-ssr',
    ssr: true,
    emptyOutDir: true,
    rollupOptions: {
      input: {
        'entry-server': 'src/entry-server.jsx',
        'head-data': 'src/lib/head-data.js',
        'ssr-smoke': 'src/ssr-smoke.jsx',
      },
      output: {
        entryFileNames: '[name].js',
        format: 'esm',
      },
    },
  },
})
