import { pick } from './i18n'
import type { Content, Lang } from './types'

export type SectionId = 'about' | 'experience' | 'education' | 'skills' | 'contact'

/** Fixed section order after the Hero (AC1). */
export const SECTION_ORDER: SectionId[] = ['about', 'experience', 'education', 'skills', 'contact']

const hasText = (c: Content, key: 'summary') => ['pt', 'en'].some((l) => pick(c[key], l as Lang))

/** Sections that have content; the others are not rendered and get no nav link (AC16). */
export function visibleSections(content: Content): SectionId[] {
  const shown: Record<SectionId, boolean> = {
    about: hasText(content, 'summary'),
    experience: content.experience.length > 0,
    education: content.education.length > 0,
    skills: content.skills.some((g) => g.tags.length > 0),
    contact: Boolean(content.contact.email || content.contact.linkedin || pick(content.resume, 'pt')),
  }
  return SECTION_ORDER.filter((id) => shown[id])
}
