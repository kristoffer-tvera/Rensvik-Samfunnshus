import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // The SSR bundle is only used at build time by scripts/prerender.mjs.
  // Bundling everything keeps it independent of node_modules resolution.
  ssr: { noExternal: true },
})
