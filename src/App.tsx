import { content as defaultContent } from './content'
import { LanguageSwitcher } from './components/LanguageSwitcher'
import { ThemeToggle } from './components/ThemeToggle'
import { Txt } from './components/Txt'
import { useDocumentMeta } from './useDocumentMeta'
import type { Content } from './types'

export function App({ content = defaultContent }: { content?: Content }) {
  useDocumentMeta(content)
  return (
    <>
      <header>
        <LanguageSwitcher labels={content.labels} />
        <ThemeToggle labels={content.labels} />
      </header>
      <main>
        <h1>{content.name}</h1>
        <Txt as="p" text={content.headline} />
        <Txt as="p" text={content.summary} />
      </main>
    </>
  )
}
