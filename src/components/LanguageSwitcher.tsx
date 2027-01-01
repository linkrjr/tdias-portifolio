import { setLanguage, useI18n } from '../i18n'
import type { Labels, Lang } from '../types'

const LANGS: { lang: Lang; htmlLang: string }[] = [
  { lang: 'pt', htmlLang: 'pt-BR' },
  { lang: 'en', htmlLang: 'en' },
]

export function LanguageSwitcher({ labels }: { labels: Labels }) {
  const { lang, t } = useI18n()
  return (
    <div className="seg" role="group" aria-label={t(labels.languageGroup)}>
      {LANGS.map((l) => (
        <button
          key={l.lang}
          type="button"
          lang={l.htmlLang}
          aria-pressed={lang === l.lang}
          onClick={() => setLanguage(l.lang)}
        >
          {labels.languageNames[l.lang]}
        </button>
      ))}
    </div>
  )
}
