import { defineConfig } from 'vitest/config'
import type { Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { content } from './src/content'
import { injectHead } from './src/head'

/** Writes title, description, Open Graph, Twitter, favicon and analytics tags from the content file. */
const seoHead = (): Plugin => ({
  name: 'seo-head',
  transformIndexHtml: { order: 'pre', handler: (html) => injectHead(html, content) },
})

export default defineConfig({
  plugins: [react(), seoHead()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test-setup.ts'],
    css: false,
    testTimeout: 30000,
  },
})
