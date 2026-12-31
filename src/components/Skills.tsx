import type { Content } from '../types'
import { Section } from './Section'
import { Txt } from './Txt'

export function Skills({ content }: { content: Content }) {
  return (
    <Section id="skills" content={content}>
      <div className="sgroups">
        {content.skills
          .filter((g) => g.tags.length > 0)
          .map((group, i) => (
            <div key={i}>
              <Txt as="h3" className="glabel" text={group.label} />
              <ul className="tags">
                {group.tags.map((tag, j) => (
                  <li key={j} className="tag">
                    <Txt text={tag.label} />
                    {tag.level && <Txt as="i" text={tag.level} />}
                  </li>
                ))}
              </ul>
            </div>
          ))}
      </div>
    </Section>
  )
}
