# Shokri Samara, portfolio

[![CI](https://github.com/Shokri2/shokri-portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/Shokri2/shokri-portfolio/actions/workflows/ci.yml)

My personal website: the projects I built, what they do and how to reach me.

**Live:** https://shokri-samara.onrender.com

## Stack

React (JavaScript), Vite and plain CSS. No UI library. The CSS is built into `index.html`, so the page never shows without styles.

## Run it

Needs Node.js 20 or newer.

```bash
npm install
npm run dev
```

The site opens at http://localhost:5173

## Files

- `src/data.js`: all the text: projects, results, skills and links
- `src/App.jsx`: the page
- `src/components/`: the booking demo, project panels, wrong-word squares and facts list
- `public/`: project images and the CV

Every push to `main` runs the lint and the build on GitHub Actions. Render serves `dist/` as a static site.
