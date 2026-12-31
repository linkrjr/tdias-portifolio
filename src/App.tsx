import { content as defaultContent } from './content'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Txt } from './components/Txt'
import { visibleSections } from './sections'
import { useDocumentMeta } from './useDocumentMeta'
import { useI18n } from './i18n'
import type { Content } from './types'

export function App({ content = defaultContent }: { content?: Content }) {
  useDocumentMeta(content)
  const { t } = useI18n()
  const sections = visibleSections(content)
  return (
    <div id="top">
      <a className="skip" href="#main">
        {t(content.labels.skipToContent)}
      </a>
      <Header content={content} sections={sections} />
      <main id="main" tabIndex={-1}>
        <h1>{content.name}</h1>
        <Txt as="p" text={content.headline} />
        <Txt as="p" text={content.summary} />
      </main>
      <Footer content={content} />
    </div>
  )
}
