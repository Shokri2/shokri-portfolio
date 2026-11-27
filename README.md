# Shokri Samara — Portfolio

React + Vite + Tailwind CSS + Framer Motion.

## Run locally

Requires Node.js 20 or newer (https://nodejs.org).

```bash
npm install
npm run dev
```

The site opens at http://localhost:5173

## Build for production

```bash
npm run build
```

The finished site is in `dist/`. You can deploy it to Vercel or Netlify
(build command: `npm run build`, output folder: `dist`).

## Where to edit

- `src/data/profile.ts` — all the text: bio, links, projects, skills.
- `public/profile.jpg` — your photo (square works best). If it is missing, an "SS" monogram is shown.
- `src/pages/home.tsx` — the page layout and sections.
- `src/index.css` — colours, fonts and animations.
