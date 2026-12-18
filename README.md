# safegrind.github.io

My personal portfolio, built with [Astro](https://astro.build) (a static site generator) and hosted on GitHub Pages. It's styled like the menu of a co-op survival game: a low-poly 3D island at night (built from scratch with Three.js, no 3D models), a hotbar for navigation, skills as an inventory, projects as expeditions, and achievements you unlock as you explore.

**Live site:** https://safegrind.github.io

## Features
- Procedural 3D campfire scene with flickering firelight, rising embers, mouse parallax and a clickable loot chest
- Survival-game hotbar navigation (press 1–6)
- Achievement pop-ups as you explore, plus a scroll progress bar
- Filterable skills inventory with proficiency meters
- A project page generated for every project from one data file
- Custom "You Died" 404 page and a hidden Konami code easter egg
- Responsive, pauses the 3D scene when it's off-screen, and respects reduced-motion settings

## Editing content
All text lives in `src/data/site.ts`. Add a project to the `projects` array and its card and page are created automatically.

## Run locally
```bash
npm install
npm run dev     # http://localhost:4321
npm run build   # outputs to dist/
```

## Deployment
Every push to `main` builds and deploys through GitHub Actions (`.github/workflows/deploy.yml`).
