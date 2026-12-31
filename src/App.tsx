import { content as defaultContent } from './content'
import { About } from './components/About'
import { Contact } from './components/Contact'
import { Education } from './components/Education'
import { Experience } from './components/Experience'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Skills } from './components/Skills'
import { visibleSections } from './sections'
import { useDocumentMeta } from './useDocumentMeta'
import { useI18n } from './i18n'
import type { Content } from './types'

export function App({ content = defaultContent }: { content?: Content }) {
  useDocumentMeta(content)
  const { t } = useI18n()
  const sections = visibleSections(content)
  const has = (id: (typeof sections)[number]) => sections.includes(id)
  return (
    <div id="top">
      <a className="skip" href="#main">
        {t(content.labels.skipToContent)}
      </a>
      <Header content={content} sections={sections} />
      <main id="main" tabIndex={-1}>
        <Hero content={content} showContact={has('contact')} />
        {has('about') && <About content={content} />}
        {has('experience') && <Experience content={content} />}
        {has('education') && <Education content={content} />}
        {has('skills') && <Skills content={content} />}
        {has('contact') && <Contact content={content} />}
      </main>
      <Footer content={content} />
    </div>
  )
}
