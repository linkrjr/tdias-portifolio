import type { ReactNode } from 'react'
import type { SectionId } from '../sections'
import type { Content } from '../types'
import { Txt } from './Txt'

interface Props {
  id: SectionId
  content: Content
  className?: string
  children: ReactNode
}

/** Section shell: numbered eyebrow (CSS counter, visible sections only) + H2 + content. */
export function Section({ id, content, className, children }: Props) {
  return (
    <section id={id} className={`sec${className ? ` ${className}` : ''}`} aria-labelledby={`${id}-title`}>
      <div className="wrap sgrid">
        <div className="sh">
          <div className="eyebrow" aria-hidden="true" />
          <Txt as="h2" id={`${id}-title`} className="h2" text={content.labels.headings[id]} />
        </div>
        <div>{children}</div>
      </div>
    </section>
  )
}
