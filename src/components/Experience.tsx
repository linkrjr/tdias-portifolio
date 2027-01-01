import { formatDate, sortNewestFirst } from '../format'
import { htmlLang, pick, useI18n } from '../i18n'
import type { Content, Role } from '../types'
import { PinIcon } from './icons'
import { Section } from './Section'
import { Txt } from './Txt'

function RoleItem({ role, content }: { role: Role; content: Content }) {
  const { lang } = useI18n()
  const months = pick(content.labels.months, lang)?.value ?? []
  const bullets = pick(role.bullets, lang)
  const current = !role.end
  return (
    <li className={current ? 'cur' : undefined}>
      <p className="dt">
        {formatDate(role.start, months)} –{' '}
        {role.end ? formatDate(role.end, months) : <Txt as="b" text={content.labels.present} />}
      </p>
      <div>
        <Txt as="h3" className="h3" text={role.company} />
        <Txt as="p" className="role" text={role.title} />
        {pick(role.location, lang) && (
          <p className="rloc">
            <PinIcon />
            <Txt text={role.location} />
          </p>
        )}
        {bullets && (
          <ul className="bul" lang={bullets.fallback ? htmlLang(bullets.lang) : undefined}>
            {bullets.value.map((b, i) => (
              <li key={i}>{b}</li>
            ))}
          </ul>
        )}
      </div>
    </li>
  )
}

export function Experience({ content }: { content: Content }) {
  return (
    <Section id="experience" content={content}>
      <ol className="tl">
        {sortNewestFirst(content.experience).map((role, i) => (
          <RoleItem key={i} role={role} content={content} />
        ))}
      </ol>
    </Section>
  )
}
