import { withBase } from '../format'
import { pick, useI18n } from '../i18n'
import type { Content } from '../types'
import { DownloadIcon, PinIcon } from './icons'
import { Txt } from './Txt'

export function Hero({ content, showContact }: { content: Content; showContact: boolean }) {
  const { lang } = useI18n()
  const { labels } = content
  const resume = pick(content.resume, lang)
  return (
    <section id="hero" className="hero" aria-label={content.name}>
      <div className="wrap hgrid">
        <div className="av rise">
          {content.photo ? (
            <div className="avatar">
              <img src={withBase(content.photo, import.meta.env.BASE_URL)} alt={content.name} />
            </div>
          ) : (
            <div className="avatar" role="img" aria-label={content.name}>
              {content.initials}
            </div>
          )}
        </div>
        <div>
          <h1 className="name rise">{content.name}</h1>
          <Txt as="p" className="headline rise" text={content.headline} />
          {pick(content.location, lang) && (
            <p className="loc rise">
              <PinIcon size={18} />
              <Txt text={content.location} />
            </p>
          )}
          {(showContact || resume) && (
            <div className="cta rise">
              {showContact && (
                <a className="btn pri" href="#contact">
                  <Txt text={labels.contactButton} />
                </a>
              )}
              {resume && (
                <a className="btn" href={withBase(resume.value, import.meta.env.BASE_URL)} download>
                  <DownloadIcon />
                  <Txt text={labels.downloadResume} />
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
