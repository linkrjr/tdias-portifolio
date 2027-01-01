import { useEffect } from 'react'
import { htmlLang, useI18n } from './i18n'
import type { Content } from './types'

/** Keeps <html lang>, the title and the meta description in step with the language (AC13). */
export function useDocumentMeta(content: Content) {
  const { lang, t } = useI18n()
  const title = t(content.seo.title)
  const description = t(content.seo.description)
  useEffect(() => {
    document.documentElement.lang = htmlLang(lang)
    if (title) document.title = title
    let meta = document.head.querySelector<HTMLMetaElement>('meta[name="description"]')
    if (!meta) {
      meta = document.createElement('meta')
      meta.name = 'description'
      document.head.appendChild(meta)
    }
    meta.content = description
  }, [lang, title, description])
}
