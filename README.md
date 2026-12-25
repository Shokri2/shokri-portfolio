# Shokri Samara, portfolio

[![CI](https://github.com/Shokri2/shokri-portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/Shokri2/shokri-portfolio/actions/workflows/ci.yml)

My personal website: who I am, the full stack and AI projects I built, and how to reach me.

**Live:** https://shokri-samara.onrender.com

## Stack

- React 19 (JavaScript) and Vite
- Tailwind CSS 4
- Framer Motion for the animations

The CSS is built into `index.html`, so the page never shows without styles.

## Run it

Needs Node.js 20 or newer.

```bash
npm install
npm run dev
```

The site opens at http://localhost:5173

## Files

- `src/data.js`: all the content: bio, links, projects and skills
- `src/App.jsx`: the page
- `src/components/`: one file for each section, plus the small shared parts
- `src/index.css`: colors, fonts and animations
- `public/`: the CV, the photo and the icon

Every push to `main` runs the lint and the build on GitHub Actions. Render serves `dist/` as a static site.
