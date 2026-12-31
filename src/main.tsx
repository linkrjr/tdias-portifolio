import '@fontsource-variable/bricolage-grotesque/opsz.css'
import '@fontsource-variable/instrument-sans'
import '@fontsource-variable/jetbrains-mono'
import './styles.css'
import { hydrateRoot, createRoot } from 'react-dom/client'
import { App } from './App'
import { loadLanguage } from './i18n'
import { loadTheme } from './theme'

loadLanguage()
loadTheme()

const root = document.getElementById('root')!
// The prerendered Portuguese page is hydrated; the stores render Portuguese/light on that first pass.
if (root.hasChildNodes()) hydrateRoot(root, <App />)
else createRoot(root).render(<App />)
