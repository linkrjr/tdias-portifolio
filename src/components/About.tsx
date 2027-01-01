import type { Content } from '../types'
import { Section } from './Section'
import { Txt } from './Txt'

export function About({ content }: { content: Content }) {
  return (
    <Section id="about" content={content}>
      <Txt as="p" className="lede" text={content.summary} />
    </Section>
  )
}
