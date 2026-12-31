# Career portfolio website (Tiago Dias)

Type: FEATURE
Tech stack: Bun + TypeScript, Vite + React, Vitest; static site (no backend, no datastore), hosted on Cloudflare Pages

## Problem
Tiago Dias, a B2B sales specialist with 17+ years of experience, has only a LinkedIn-exported PDF résumé. A personal bilingual (Portuguese/English) website gives recruiters and clients one link to read his career, see his skills, contact him and download his résumé.

## User stories
- As a recruiter, I can read Tiago's summary, experience, education and skills on one page so that I can judge his fit quickly.
- As a visitor, I see the site in my browser's language (English or Portuguese) and can switch language so that I read it comfortably.
- As a visitor, I can email Tiago, open his LinkedIn, or download his résumé PDF so that I can follow up.
- As a visitor, I can switch between light and dark themes so that the site is comfortable to read.
- As the owner, I can update all site text in one content file and redeploy so that I keep the site current without touching layout.

## Acceptance criteria
- AC1: The site is a single page with sections in this order: Hero, About, Experience, Education, Skills, Contact. There is no Projects section.
- AC2: A sticky header stays visible while scrolling and holds anchor links to each visible section, the language switcher and the theme toggle. Clicking a nav link scrolls to that section (smooth scroll, instant when the visitor prefers reduced motion).
- AC3: Below 768px wide the nav links collapse into a menu button; opening it shows the links, choosing a link closes it and scrolls to the section; Escape closes it and returns focus to the button.
- AC4: The Hero shows the name "Tiago Dias", the headline, the location, a "TD" initials avatar, and buttons "Contact" (scrolls to Contact) and "Download résumé" (downloads the PDF).
- AC5: When a photo is set in the content file, the Hero shows the photo (with alt text of the name) instead of the initials avatar.
- AC6: About shows the summary from the résumé.
- AC7: Experience lists all 7 roles from the résumé, newest first, each with company, title, date range, location and bullet points. The current role (Grupo 3corações) shows "Present" / "Atual" as its end date.
- AC8: Education lists all 5 entries from the résumé, newest first, each with institution, course and period.
- AC9: Skills shows grouped tags: Core competencies (commercial proposals, account management, goal management, B2B, consultative selling, prospecting, negotiation), Tools (SAP, Salesforce, Oracle), Sectors (Food Service, Horeca), Languages (Portuguese – native, English – full professional).
- AC10: Contact shows the email ti_oliveira@hotmail.com as a mailto link, a LinkedIn link to www.linkedin.com/in/tiagodiaso opening in a new tab, and the "Download résumé" button. There is no contact form.
- AC11: "Download résumé" downloads the provided résumé PDF in both languages.
- AC12: On a first visit, a browser whose preferred language starts with "en" sees English; every other browser language sees Portuguese.
- AC13: The language switcher changes all visible text, the page's language attribute, the document title and the meta description immediately, without reloading or changing the URL; the choice is remembered on later visits and overrides the browser language.
- AC14: Portuguese text matches the résumé (obvious typos corrected); English text is a faithful translation of it.
- AC15: When a text or the résumé file is missing in the current language, the other language's version is shown instead.
- AC16: A section with no content in the content file is not rendered and its nav link is removed; an item with a missing optional field (e.g. no bullets, no location, no résumé file, no LinkedIn) renders without that field or button.
- AC17: On a first visit the theme follows the OS light/dark setting; the toggle switches theme, the choice is remembered and overrides the OS setting; there is no flash of the wrong theme on load.
- AC18: From 360px to wide desktop there is no horizontal scrolling and no text overlaps or is cut off.
- AC19: Every interactive element is reachable and operable by keyboard with a visible focus indicator; a "Skip to content" link is the first focusable element; text and controls meet WCAG AA contrast in both themes; images have alt text; animations are disabled when the visitor prefers reduced motion.
- AC20: The page has a title, meta description, Open Graph and Twitter card tags (title, description, image) and a favicon, all taken from the content file; the shipped static HTML carries the Portuguese values.
- AC21: When an analytics token is set in the content file, the Cloudflare Web Analytics script loads; when it is empty, no analytics script or request is made.
- AC22: The production build outputs static files only, and the README documents the Cloudflare Pages build command, output folder, and how to edit the content file, replace the résumé PDF, add a photo and set the analytics token.
- AC23: All site text comes from the single content file; no visible text is hard-coded in the layout except via that file.

## Detailed behaviour

**Content source.** All content is taken from the provided résumé (`/Users/ronaldogomes/Desktop/taxibox/tiago-dias-resume.pdf`), which is copied into the project as the downloadable résumé:
- Name: Tiago Dias. Location: São Paulo, São Paulo, Brasil.
- Headline: "Especialista Comercial | B2B | Vendas Consultivas | Prospecção | Negociação | SAP | Salesforce | Food Service | Horeca".
- Summary: the "Resumo" paragraph.
- Experience (newest first): Grupo 3corações – Consultor de vendas (Aug 2026 – Present, São Paulo); TDO Assessoria Empresarial – Executivo de vendas (Sep 2022 – May 2026, São Paulo); ADS Group – Executivo de vendas (Aug 2016 – May 2022, Sydney, Australia); Mimaki Brasil – Analista Regional Comercial (Jan 2014 – Jan 2016); Seara Alimentos S/A (Marfrig Group) – Vendedor Externo (Jul 2012 – Dec 2012); Sodexo do Brasil – Estagiário de vendas (Jul 2009 – Sep 2011, Alphaville); Financeira Alfa – Estagiário de Administração (Dec 2006 – Dec 2008). Each with its bullets from the PDF.
- Education (newest first): Australian Pacific College – Project Management (2020–2022); Australian Pacific College – Marketing & Communication (2018–2019); ELSIS English Language Schools – General English (2016–2017); Uninove – Bacharelado em Administração (Feb 2010 – Dec 2013); Colégio Rocha Marmo – Ensino Médio e Técnico em Informática (Jan 2001 – Dec 2003).
- Contact: ti_oliveira@hotmail.com, LinkedIn tiagodiaso.

**Hero.** Initials avatar (or photo), name, headline, location, "Contact" and "Download résumé" buttons. The headline may wrap on small screens.

**Header.** Name/initials link back to top, section links, language switcher showing "PT | EN" with the current one marked, theme toggle with an accessible label describing the action ("Switch to dark theme").

**Experience.** Vertical timeline; dates shown as month + year in the current language (e.g. "ago 2026 – Atual" / "Aug 2026 – Present"). Long bullet lists (Financeira Alfa has 15) are shown in full.

**Footer.** Copyright line with the name and the current year.

**States.** The site is static: there is no loading or error state for content. Empty sections and missing optional fields are hidden (AC16). If JavaScript is disabled, the page still shows the Portuguese content in the light/OS theme.

## Access and permissions
Public; anyone with the link can view everything. No login, no admin screen. Only the owner edits content, by changing the content file and redeploying.

## Business rules
- Default language: browser language starting with "en" → English; anything else → Portuguese. Visitor choice is remembered in the browser and wins over detection.
- Default theme: OS setting; visitor choice is remembered and wins.
- Missing translation → show the other language. Empty section → hidden with its nav link.
- Section order is fixed: Hero, About, Experience, Education, Skills, Contact.
- Experience and Education are shown newest first.
- Analytics loads only when a token is set.
- Mobile menu breakpoint: below 768px. Minimum supported width: 360px.

## Scope
- In scope: the single-page site, bilingual content from the résumé, theme toggle, résumé download, SEO/share metadata, optional analytics, static build, README with deploy and content-editing instructions, tests for language detection/fallback, theme choice, empty-section hiding and rendering of content.
- Out of scope: Projects section, contact form, blog, CMS, separate URLs per language, IP or GPS location detection, automated deploy/CI, custom domain setup, a translated English PDF, a real photo.
- Must stay unchanged: the Portuguese résumé content's meaning (no invented roles, dates, achievements or skills beyond the PDF).
