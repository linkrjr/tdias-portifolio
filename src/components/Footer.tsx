import { useI18n } from '../i18n'
import type { Content } from '../types'

export function Footer({ content }: { content: Content }) {
  const { t } = useI18n()
  const text = t(content.labels.footer)
    .replace('{year}', String(new Date().getFullYear()))
    .replace('{name}', content.name)
  return (
    <footer className="foot">
      <div className="wrap">
        <p suppressHydrationWarning>{text}</p>
      </div>
    </footer>
  )
}
