import { defineConfig } from 'vitest/config'
import type { Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { content } from './src/content'
import { injectHead } from './src/head'

// '/' by default; the GitHub Pages workflow sets e.g. BASE_PATH=/tdias-portifolio/
const base = process.env.BASE_PATH || '/'

/** Writes title, description, Open Graph, Twitter, favicon and analytics tags from the content file. */
const seoHead = (): Plugin => ({
  name: 'seo-head',
  transformIndexHtml: { order: 'pre', handler: (html) => injectHead(html, content, base) },
})

export default defineConfig({
  base,
  plugins: [react(), seoHead()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test-setup.ts'],
    css: false,
    testTimeout: 30000,
  },
})
