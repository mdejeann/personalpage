# MDG Digital & Software Solutions — portfolio

Static, bilingual (ES/EN) personal site. No build step.

- `index.html` — content (Spanish is the default text in the HTML)
- `main.js` — English translations, language switch, light/dark theme
- `styles.css` — styles
- `assets/cv/` — CV PDFs (ES/EN, Software and AI & Data)

## Run locally

```bash
cd site && python3 -m http.server 4173
```

Open http://localhost:4173 (add `?lang=en` to force English).

## Edit content

Each translatable element has a `data-i18n="key"`. Change the Spanish text in
`index.html` and the English text under the same key in `main.js`.

## Deploy

Any static host works (GitHub Pages, Netlify, Vercel, Cloudflare Pages):
publish the `site/` folder as-is.
