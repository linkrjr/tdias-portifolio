# Tiago Dias, career portfolio

A single-page, bilingual (Portuguese / English) portfolio. Static site built with Bun, Vite, React and TypeScript. All text lives in one content file, `src/content.ts`.

## Develop

```sh
bun install
bun run dev        # dev server
bun run test       # vitest
bun run lint       # eslint
bun run typecheck  # tsc --noEmit
bun run build      # static site in dist/
bun run preview    # serve dist/ locally
```

## Deploy on GitHub Pages

`.github/workflows/deploy.yml` builds the site with Bun and publishes `dist/` on every push to `main` (or by hand from the Actions tab).

1. In the repository, open **Settings → Pages** and set **Source** to **GitHub Actions**.
2. Push to `main`. The site goes live at `https://<owner>.github.io/<repo>/`.
3. Set `seo.siteUrl` in `src/content.ts` to that address, sub-path included (for example `https://linkrjr.github.io/tdias-portifolio`).

Because the site is served under `/<repo>/`, the workflow builds with `BASE_PATH=/<repo>/`. Root paths in `src/content.ts` (`/tiago-dias-resume.pdf`, `/photo.jpg`, `/og-image.png`, `/favicon.svg`) get that prefix automatically, so keep writing them starting with `/`. To try the sub-path build locally: `BASE_PATH=/tdias-portifolio/ bun run build && bun run preview`.

### Moving to a custom domain

1. Add `public/CNAME` containing the domain (for example `tiagodias.com.br`) and configure DNS as described in GitHub's Pages custom-domain docs.
2. In **Settings → Secrets and variables → Actions → Variables**, add `BASE_PATH` with the value `/`.
3. Enter the domain in **Settings → Pages → Custom domain**, enable **Enforce HTTPS**, and set `seo.siteUrl` to `https://<domain>`.

## Deploy on Cloudflare Pages

Create a Pages project from the Git repository and set:

| Setting | Value |
|---|---|
| Framework preset | None |
| Build command | `bun run build` |
| Build output directory | `dist` |

The build writes static files only (HTML, JS, CSS, fonts, the résumé PDF and images). `bun run build` runs the client build, an SSR build and a prerender step, so `dist/index.html` already contains the Portuguese page and visitors without JavaScript can read it. Cloudflare Pages needs no server and no environment variables. If the Pages build image has no Bun, set the environment variable `BUN_VERSION` in the project settings.

## Edit the content

Everything visible is in `src/content.ts`. Edit it and redeploy; the layout does not change.

- A plain string (`'SAP'`) is the same in both languages.
- `{ pt: '...', en: '...' }` holds one text per language. If one language is missing or empty, the other language's text is shown instead.
- Experience and education are shown newest first, sorted by start date, so the order in the file does not matter. A role without `end` is the current one and shows "Atual" / "Present".
- Dates are `{ year, month }` (month 1-12, optional).
- Leave a list empty (`education: []`, `experience: []`, `skills: []`) or remove the summary to hide that section; its nav link and number disappear too.
- An item can omit optional fields (`location`, `bullets`, `level`) and it renders without them.
- Buttons, nav labels, headings, aria labels and the footer line are in `labels`.
- SEO fields (title, description, share image, favicon, site address) are in `seo`. The shipped static HTML carries the Portuguese values; switching language on the page updates the title and description. Set `seo.siteUrl` to the public address (for example `https://tiagodias.pages.dev`, or `https://linkrjr.github.io/tdias-portifolio` on GitHub Pages) so `og:image` and `twitter:image` are absolute (and `og:url` is added).

## Replace the résumé PDF

Put the new PDF in `public/` (replacing `public/tiago-dias-resume.pdf` keeps the same path) and make sure `resume` in `src/content.ts` points to it:

```ts
resume: { pt: '/tiago-dias-resume.pdf' },
```

Add an `en` entry (`{ pt: '/cv.pdf', en: '/resume-en.pdf' }`) to serve a separate English file. A language without a file uses the other one. With no file at all, both "Download résumé" buttons are hidden.

## Add a photo

Copy the image into `public/` (for example `public/photo.jpg`, roughly square) and set it in `src/content.ts`:

```ts
photo: '/photo.jpg',
```

The Hero then shows the photo (alt text is the name) instead of the "TD" initials. Set it back to `''` to return to the initials.

## Set the analytics token

Create a site in Cloudflare Web Analytics, copy its token and set:

```ts
analyticsToken: 'your-token',
```

The Cloudflare beacon script is then added to the page at build time. With an empty token (the default) no analytics script is included and no request is made.

## Theme and language

- Language: a browser language starting with `en` gets English, anything else Portuguese. The visitor's PT / EN choice is stored in `localStorage` and wins on later visits.
- Theme: follows the OS light/dark setting until the visitor uses the toggle; the choice is stored and wins. A small inline script in `index.html` applies it before first paint to avoid a flash.
