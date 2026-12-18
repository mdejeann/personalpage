# MDG Digital & Software Solutions — portfolio (React)

Bilingual (ES/EN) portfolio built with **Vite + React + react-router-dom + framer-motion**.
The previous static version lives in `../site/` (backup in `../backup-2026-12-18/site-static/`).

## Run

```bash
npm install
npm run dev       # dev server on http://localhost:4173
npm run build     # production build into dist/
npm run preview   # serve dist/ on http://localhost:4173
```

Add `?lang=en` to any URL to force English (the choice is remembered).

## Structure

- `src/data/content.js` — **all projects and experience/education entries** (ES + EN). Each `slug` becomes a route.
- `src/i18n.jsx` — UI strings (ES/EN), language context, `?lang=` support.
- `src/pages/` — `Home`, `ProjectPage` (`/proyectos/:slug`), `ExperiencePage` (`/experiencia/:slug`), `NotFound`.
- `src/components/RouteLoader.jsx` — full-screen loader with the animated emblem, shown on first load and on every route change (~0.9 s; short fade with `prefers-reduced-motion`).
- `public/img/` — images. Missing images are hidden automatically.
  - `cumbrecert-admin.webp` — CumbreCert admin dashboard (card thumbnail + detail page cover).
  - `aws-builder-center.webp` — AWS Builder Center photo for the "Eventos y comunidad" strip (add it; ~1400px wide, 16:9).
- `public/assets/cv/` — CV PDFs.

## Routes

- `/`
- `/proyectos/escape-from-zona-sur`, `/proyectos/cumbrecert`, `/proyectos/balancin-tenaz`,
  `/proyectos/juego-de-autos-procedural`, `/proyectos/ml-vision-por-computadora`
- `/experiencia/promotor-tecnologia-playstation-aws`, `/experiencia/desarrollador-web-fiuba`,
  `/experiencia/ingenieria-informatica-fiuba`, `/experiencia/colegio-nacional-buenos-aires`

## Deploy (SPA routing)

Deep links like `/proyectos/cumbrecert` need the host to serve `index.html` for unknown paths:

- **Netlify / Cloudflare Pages**: `public/_redirects` is included (`/* /index.html 200`).
- **Vercel**: `vercel.json` rewrites are included.
- **GitHub Pages** (no rewrites): `public/404.html` stores the path and redirects to `/`, and `index.html` restores it.
  If you deploy under a sub-path (`user.github.io/repo/`), set `base` in `vite.config.js` and the router `basename`.
- **nginx**: `try_files $uri /index.html;`
