# Shokri Samara — Portfolio

[![CI](https://github.com/Shokri2/shokri-portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/Shokri2/shokri-portfolio/actions/workflows/ci.yml)
[![Live](https://img.shields.io/badge/Live-shokri--samara.onrender.com-46E3B7?logo=render&logoColor=white)](https://shokri-samara.onrender.com)

My personal portfolio website: who I am, the full-stack and AI projects I have built, and how to reach me.

**Live:** https://shokri-samara.onrender.com

## Tech stack

- React 19 + TypeScript
- Vite
- Tailwind CSS 4
- Framer Motion (animations)
- Radix UI / shadcn components
- Wouter (routing)

## Run locally

Requires Node.js 20 or newer.

```bash
npm install
npm run dev
```

The site opens at http://localhost:5173

## Build

```bash
npm run build      # production build in dist/
npm run typecheck  # TypeScript check
```

Every push to `main` runs the type check and production build on GitHub Actions ([CI workflow](.github/workflows/ci.yml)).

Deployed on Render as a static site (build command `npm install && npm run build`, publish directory `dist`).

## Project structure

- `src/data/profile.ts` — all content: bio, links, projects and skills
- `src/pages/home.tsx` — page layout and sections
- `src/components/` — shared and UI components
- `src/index.css` — theme, fonts and animations
