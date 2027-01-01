import type { ElementType, ReactNode } from 'react'
import { htmlLang, useI18n } from '../i18n'
import type { Text } from '../types'

interface Props {
  text: Text | undefined
  as?: ElementType
  className?: string
  id?: string
  children?: (value: string) => ReactNode
}

/**
 * Renders a content text in the current language. When it falls back to the other
 * language the element gets that language's `lang` (AC15). Renders nothing when missing.
 */
export function Txt({ text, as: Tag = 'span', className, id, children }: Props) {
  const { pick } = useI18n()
  const picked = pick(text)
  if (!picked) return null
  return (
    <Tag className={className} id={id} lang={picked.fallback ? htmlLang(picked.lang) : undefined}>
      {children ? children(picked.value) : picked.value}
    </Tag>
  )
}
