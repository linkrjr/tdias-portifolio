import { renderToString } from 'react-dom/server'
import { App } from './App'

/** Prerenders the page in Portuguese with the light/OS theme (what no-JS visitors get). */
export function render(): string {
  return renderToString(<App />)
}
