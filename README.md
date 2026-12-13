# atytenko.com
Personal site of Andrii Tytenko: one static page built with Astro, no client framework.
Dark theme only. Motion is plain TypeScript with no dependencies: the hero overlay in `src/components/Hero.astro` and the panel and reveal script in `src/scripts/motion.ts`.
Content lives in `src/data/profile.ts`; design tokens in `src/styles/global.css`.
Requires Node 26 (`.nvmrc`) and pnpm 12 (`packageManager` in `package.json`).
- `pnpm install`, then `pnpm dev` for local development
- `pnpm build` writes the site to `dist/`; `pnpm check` type-checks it
- `pnpm assets` regenerates `public/og.png`, `public/favicon.svg` and `public/apple-touch-icon.png`
Deploy: every push to `main` builds on GitHub Actions and publishes to GitHub Pages
(`.github/workflows/deploy.yml`). `public/CNAME` sets the custom domain; in the repo settings,
set Pages source to "GitHub Actions".
