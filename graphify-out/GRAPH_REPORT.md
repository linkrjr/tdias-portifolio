# Graph Report - tdias-portifolio  (2026-12-31)

## Corpus Check
- 44 files · ~13,001 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 1, .lock 1, .css 1)

## Summary
- 243 nodes · 596 edges · 10 communities
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 4 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `651cb728`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- App.tsx
- App
- theme.ts
- head.ts
- i18n.ts
- compilerOptions
- Career portfolio website (Tiago Dias)
- Tiago Dias, career portfolio
- contrast.test.ts

## God Nodes (most connected - your core abstractions)
1. `useI18n()` - 25 edges
2. `App()` - 24 edges
3. `Content` - 20 edges
4. `Txt()` - 18 edges
5. `pick()` - 18 edges
6. `loadLanguage()` - 13 edges
7. `compilerOptions` - 13 edges
8. `Section()` - 12 edges
9. `Contact()` - 10 edges
10. `content` - 10 edges

## Surprising Connections (you probably didn't know these)
- `seoHead()` --calls--> `injectHead()`  [EXTRACTED]
  vite.config.ts → src/head.ts
- `App()` --calls--> `About()`  [EXTRACTED]
  src/App.tsx → src/components/About.tsx
- `App()` --calls--> `Contact()`  [EXTRACTED]
  src/App.tsx → src/components/Contact.tsx
- `App()` --calls--> `Education()`  [EXTRACTED]
  src/App.tsx → src/components/Education.tsx
- `App()` --calls--> `Experience()`  [EXTRACTED]
  src/App.tsx → src/components/Experience.tsx

## Import Cycles
- None detected.

## Communities (10 total, 0 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.05
Nodes (53): dependencies, @fontsource-variable/bricolage-grotesque@^6.0.3, @fontsource-variable/instrument-sans@^6.0.1, @fontsource-variable/jetbrains-mono@^6.0.2, react@^19.3.1, devDependencies, eslint@^10.17.0, @eslint/js@^10.0.1 (+45 more)

### Community 1 - "App.tsx"
Cohesion: 0.14
Nodes (35): About(), Contact(), withProtocol(), Education(), Experience(), RoleItem(), Footer(), Hero() (+27 more)

### Community 2 - "App"
Cohesion: 0.12
Nodes (17): react-dom@^19.3.1, react-dom, @testing-library/react, @testing-library/user-event, App(), NOT_TEXT, sentinelize(), renderApp() (+9 more)

### Community 3 - "theme.ts"
Cohesion: 0.15
Nodes (21): Header(), LANGS, LanguageSwitcher(), Moon(), Sun(), ThemeToggle(), applyAttribute(), getTheme() (+13 more)

### Community 4 - "head.ts"
Cohesion: 0.15
Nodes (11): indexPath, { render }, root, ssrDir, filesIn(), escapeHtml(), injectApp(), injectHead() (+3 more)

### Community 5 - "i18n.ts"
Cohesion: 0.19
Nodes (16): Props, detectLanguage(), getLanguage(), I18n, isLang(), isMissing(), LANG_STORAGE_KEY, listeners (+8 more)

### Community 6 - "compilerOptions"
Cohesion: 0.13
Nodes (14): compilerOptions, isolatedModules, jsx, lib, module, moduleResolution, noEmit, noUnusedLocals (+6 more)

### Community 7 - "Career portfolio website (Tiago Dias)"
Cohesion: 0.22
Nodes (8): Acceptance criteria, Access and permissions, Business rules, Career portfolio website (Tiago Dias), Detailed behaviour, Problem, Scope, User stories

### Community 8 - "Tiago Dias, career portfolio"
Cohesion: 0.22
Nodes (8): Add a photo, Deploy on Cloudflare Pages, Develop, Edit the content, Replace the résumé PDF, Set the analytics token, Theme and language, Tiago Dias, career portfolio

### Community 9 - "contrast.test.ts"
Cohesion: 0.40
Nodes (4): css, lum(), pairs, ratio()

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `package.json` to `App.tsx`, `theme.ts`, `i18n.ts`?**
  _High betweenness centrality (0.132) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05 - nodes in this community are weakly interconnected._
- **Why does `@testing-library/react` connect `App` to `package.json`?**
  _High betweenness centrality (0.049) - this node is a cross-community bridge._
- **Should `App.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1411764705882353 - nodes in this community are weakly interconnected._
- **Should `App` be split into smaller, more focused modules?**
  _Cohesion score 0.12100840336134454 - nodes in this community are weakly interconnected._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._