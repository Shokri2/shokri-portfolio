# Shokri Samara — Portfolio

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

Deployed on Render as a static site (build command `npm install && npm run build`, publish directory `dist`).

## Project structure

- `src/data/profile.ts` — all content: bio, links, projects and skills
- `src/pages/home.tsx` — page layout and sections
- `src/components/` — shared and UI components
- `src/index.css` — theme, fonts and animations
