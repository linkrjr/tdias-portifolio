// Runs after `vite build` and `vite build --ssr`: puts the Portuguese page into dist/index.html.
import { readFileSync, rmSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { injectApp } from '../src/head'

const root = resolve(import.meta.dirname, '..')
const indexPath = resolve(root, 'dist/index.html')
const ssrDir = resolve(root, 'dist-ssr')

const { render } = (await import(pathToFileURL(resolve(ssrDir, 'entry-server.js')).href)) as {
  render: () => string
}

writeFileSync(indexPath, injectApp(readFileSync(indexPath, 'utf8'), render()))
rmSync(ssrDir, { recursive: true, force: true })
console.log('prerendered dist/index.html')
