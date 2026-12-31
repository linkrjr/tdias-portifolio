import { useEffect, useRef, useState } from 'react'
import { useI18n } from '../i18n'
import type { SectionId } from '../sections'
import type { Content } from '../types'
import { LanguageSwitcher } from './LanguageSwitcher'
import { ThemeToggle } from './ThemeToggle'

export function Header({ content, sections }: { content: Content; sections: SectionId[] }) {
  const { t } = useI18n()
  const { labels } = content
  const [open, setOpen] = useState(false)
  const buttonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      buttonRef.current?.focus()
    }
    // the menu is only for narrow screens: close it when the window grows past 768px
    const mql = window.matchMedia?.('(min-width: 768px)')
    const onWide = () => mql?.matches && setOpen(false)
    document.addEventListener('keydown', onKey)
    mql?.addEventListener('change', onWide)
    return () => {
      document.removeEventListener('keydown', onKey)
      mql?.removeEventListener('change', onWide)
    }
  }, [open])

  const links = (onClick?: () => void) =>
    sections.map((id) => (
      <a key={id} href={`#${id}`} onClick={onClick}>
        {t(labels.nav[id])}
      </a>
    ))

  return (
    <header className="hdr">
      <div className="hdr-in">
        <a className="brand" href="#top" aria-label={t(labels.backToTop)}>
          <span className="mark" aria-hidden="true">
            {content.initials}
          </span>
          <span className="bn" aria-hidden="true">
            {content.name}
          </span>
        </a>
        <nav className="nav" aria-label={t(labels.mainNavigation)}>
          {links()}
        </nav>
        <div className="ctl">
          <LanguageSwitcher labels={labels} />
          <ThemeToggle labels={labels} />
          <button
            ref={buttonRef}
            type="button"
            className="ib mbtn"
            aria-expanded={open}
            aria-controls="menu"
            aria-label={t(open ? labels.closeMenu : labels.openMenu)}
            onClick={() => setOpen((o) => !o)}
          >
            <span className="bars" aria-hidden="true" />
          </button>
        </div>
      </div>
      <nav id="menu" className="mpanel" aria-label={t(labels.mainNavigation)} hidden={!open}>
        {links(() => setOpen(false))}
      </nav>
      {open && <div className="scrim" onClick={() => setOpen(false)} />}
    </header>
  )
}
