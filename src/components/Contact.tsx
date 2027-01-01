import { withBase } from '../format'
import { pick, useI18n } from '../i18n'
import type { Content } from '../types'
import { DownloadIcon, ExternalIcon } from './icons'
import { Section } from './Section'
import { Txt } from './Txt'

const withProtocol = (url: string) => (/^https?:\/\//.test(url) ? url : `https://${url}`)

export function Contact({ content }: { content: Content }) {
  const { lang } = useI18n()
  const { labels, contact } = content
  const resume = pick(content.resume, lang)
  return (
    <Section id="contact" content={content} className="contact">
      <div className="clinks">
        {contact.email && (
          <div>
            <Txt as="p" className="clabel" text={labels.emailLabel} />
            <a className="big" href={`mailto:${contact.email}`}>
              {contact.email}
            </a>
          </div>
        )}
        {contact.linkedin && (
          <div>
            <Txt as="p" className="clabel" text={labels.linkedinLabel} />
            <a className="big sm" href={withProtocol(contact.linkedin)} target="_blank" rel="noopener noreferrer">
              {contact.linkedin}
              <ExternalIcon />
              <Txt as="span" className="sr" text={labels.opensInNewTab} />
            </a>
          </div>
        )}
        {resume && (
          <div>
            <a className="btn inv" href={withBase(resume.value, import.meta.env.BASE_URL)} download>
              <DownloadIcon />
              <Txt text={labels.downloadResume} />
            </a>
          </div>
        )}
      </div>
    </Section>
  )
}
