import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Avoid needing @types/node just for one env lookup in the config.
declare const process: { env: Record<string, string | undefined> }

// Base path is configurable so the same build works everywhere:
//  - GitHub Pages (project site): set VITE_BASE=/ePortfolio/ (the deploy workflow does this)
//  - Vercel / Netlify / custom domain: leave unset -> '/'
export default defineConfig(() => ({
  plugins: [react()],
  base: process.env.VITE_BASE ?? '/',
}))
