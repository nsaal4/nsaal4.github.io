# Nour Abeid — Portfolio

Live site: [https://nsaal4.github.io](https://nsaal4.github.io)

A static personal portfolio built with **Astro**, **TypeScript**, and **modern vanilla CSS** (zero styling framework overhead, zero third-party analytics).

## Tech Stack

- **Framework:** Astro v7 (`@astrojs/sitemap` for XML sitemaps)
- **Language:** TypeScript (strict mode via `astro check`)
- **Styling:** Modern vanilla CSS (`@layer`, OKLCH tokens, `color-scheme` + `light-dark()`, native Popover API + Anchor Positioning, `@view-transition`)
- **Quality & Security:** ESLint 10 + `eslint-plugin-astro` + accessibility linting, Prettier, GitHub Actions CI, CodeQL v4, Dependabot
- **Hosting:** GitHub Pages via GitHub Actions (`withastro/action@v6`)

## Local Development

Requires **Node.js `>=22.23.4`** (Node 24 LTS recommended; see `.nvmrc`).

```bash
npm install
npm run dev
```

### Available Scripts

| Command                | Action                                                     |
| :--------------------- | :--------------------------------------------------------- |
| `npm run dev`          | Start the local Astro dev server (`http://localhost:4321`) |
| `npm run build`        | Build the static production site into `dist/`              |
| `npm run preview`      | Preview the production `dist/` build locally               |
| `npm run check`        | Run Astro & TypeScript strict type diagnostics             |
| `npm run lint`         | Run ESLint across JS, TS, and `.astro` files               |
| `npm run format`       | Format all project files with Prettier                     |
| `npm run format:check` | Verify Prettier formatting without modifying files         |

## Customizing Content

- Edit [`src/data/portfolio.ts`](./src/data/portfolio.ts) to update your tagline, bio, featured projects, skills, email, and social links.
- Add your resume PDF at `public/resume.pdf` (or update `site.resumeUrl` in `src/data/portfolio.ts`).
- Update design tokens (colors, typography, spacing) in [`src/styles/global.css`](./src/styles/global.css).

## Deployment (GitHub Pages)

Pushes to `main` automatically build and deploy via [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml).

In your GitHub repository settings, make sure **Settings → Pages → Build and deployment → Source** is set to **GitHub Actions**.
