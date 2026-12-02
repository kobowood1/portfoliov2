# Kofi Wood — Portfolio v2

An editorial, light-themed portfolio: a fixed margin index beside a long-form column, a work index with hover previews, and outcome-led case-study articles with a live chapter index.

Plain HTML, CSS and JavaScript. No build step, no dependencies.

```
index.html              Home: intro, selected work, approach, process gallery, experience, contact
cerene.html             Case study 01
bike-tempe.html         Case study 02 (with before/after comparison sliders)
coffee-and-chill.html   Case study 03
assets/site.css         Design system (Instrument Serif + Inter Tight, paper / ink / cobalt)
assets/site.js          Clock, scroll-spy, hover preview, gallery buttons, comparisons, reveals
assets/img/             Project images (WebP)
vercel.json             Clean URLs
```

## Run locally

```bash
python3 -m http.server 8000
```

## Deploy on Vercel

Import `kobowood1/portfoliov2`, set Framework to **Other**, leave the build command empty, and deploy. Every push to `main` redeploys automatically.

Motion respects `prefers-reduced-motion`; without JavaScript the pages render complete.
