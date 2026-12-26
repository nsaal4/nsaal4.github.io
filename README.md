# Nour Abeid

Live site: [https://nsaal4.github.io](https://nsaal4.github.io)

A minimal personal site built with Astro, TypeScript, and vanilla CSS.

## Local Development

Requires Node.js `>=22.23.4` (Node 24 LTS recommended, see `.nvmrc`).

```bash
npm install
npm run dev
```

### Scripts

| Command                | Action                                                     |
| :--------------------- | :--------------------------------------------------------- |
| `npm run dev`          | Start the local Astro dev server (`http://localhost:4321`) |
| `npm run build`        | Build the static production site into `dist/`              |
| `npm run preview`      | Preview the production build locally                       |
| `npm run check`        | Run Astro and TypeScript strict checks                     |
| `npm run lint`         | Run ESLint across JS, TS, and `.astro` files               |
| `npm run format`       | Format project files with Prettier                         |
| `npm run format:check` | Verify Prettier formatting                                 |

## Editing Content

- Update bio, experience, education, certifications, tools, and links in [`src/data/portfolio.ts`](./src/data/portfolio.ts).
- Adjust typography, spacing, and light/dark colors in [`src/styles/global.css`](./src/styles/global.css).

## Deployment

Pushes to `main` build and deploy automatically to GitHub Pages via [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml). Make sure **Settings > Pages > Build and deployment > Source** is set to **GitHub Actions** in your GitHub repository.
