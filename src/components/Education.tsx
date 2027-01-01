import { formatDate, sortNewestFirst } from '../format'
import { pick, useI18n } from '../i18n'
import type { Content } from '../types'
import { Section } from './Section'
import { Txt } from './Txt'

export function Education({ content }: { content: Content }) {
  const { lang } = useI18n()
  const months = pick(content.labels.months, lang)?.value ?? []
  return (
    <Section id="education" content={content} className="band">
      <ol className="edu">
        {sortNewestFirst(content.education).map((e, i) => (
          <li key={i}>
            <div>
              <Txt as="h3" className="h3" text={e.institution} />
              <Txt as="p" className="c" text={e.course} />
            </div>
            <p className="dt p">
              {formatDate(e.start, months)}
              {e.end && ` – ${formatDate(e.end, months)}`}
            </p>
          </li>
        ))}
      </ol>
    </Section>
  )
}
