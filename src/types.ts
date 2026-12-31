export type Lang = 'pt' | 'en'

/** A value that may differ per language. A missing language falls back to the other one. */
export type Localized<T> = { pt?: T; en?: T }

/** A plain string is the same in both languages (names, brands). */
export type Text = string | Localized<string>

/** Month + optional year-only precision. `month` is 1-12. */
export interface DatePoint {
  year: number
  month?: number
}

export interface Role {
  company: Text
  title: Text
  start: DatePoint
  /** Omit for the current role. */
  end?: DatePoint
  location?: Text
  bullets?: Localized<string[]>
}

export interface EducationEntry {
  institution: Text
  course: Text
  start: DatePoint
  end?: DatePoint
}

export interface SkillTag {
  label: Text
  /** Optional level shown after the label, e.g. "native". */
  level?: Text
}

export interface SkillGroup {
  label: Text
  tags: SkillTag[]
}

/** Every UI string lives here too (AC23). */
export interface Labels {
  siteName: Text
  skipToContent: Text
  mainNavigation: Text
  backToTop: Text
  openMenu: Text
  closeMenu: Text
  languageGroup: Text
  /** Text of the two switcher buttons; the same in both page languages. */
  languageNames: { pt: string; en: string }
  switchToDark: Text
  switchToLight: Text
  contactButton: Text
  downloadResume: Text
  present: Text
  opensInNewTab: Text
  emailLabel: Text
  linkedinLabel: Text
  /** Short month names, January first. */
  months: Localized<string[]>
  footer: Text
  nav: {
    about: Text
    experience: Text
    education: Text
    skills: Text
    contact: Text
  }
  headings: {
    about: Text
    experience: Text
    education: Text
    skills: Text
    contact: Text
  }
}

export interface Content {
  name: string
  initials: string
  /** Path or URL of a photo (e.g. "/photo.jpg"). Empty: the initials avatar is shown. */
  photo: string
  headline: Text
  location: Text
  summary: Text
  experience: Role[]
  education: EducationEntry[]
  skills: SkillGroup[]
  contact: {
    email: string
    /** LinkedIn address without protocol is fine. Empty: no LinkedIn link. */
    linkedin: string
  }
  /** Résumé PDF per language. A missing language uses the other one; none: no download button. */
  resume: Localized<string>
  /** Cloudflare Web Analytics token. Empty: no analytics script. */
  analyticsToken: string
  seo: {
    /** Public site address, e.g. "https://tiagodias.pages.dev". Used for absolute og:image and og:url. */
    siteUrl: string
    title: Text
    description: Text
    /** Share image path inside public/. */
    image: string
    favicon: string
  }
  labels: Labels
}
