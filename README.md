# NomadAligners — Sitio estático

Sitio estático (HTML/CSS/JS) listo para GitHub Pages + dominio propio.

Generado con Eleventy: `npm ci && npm run dev` para verlo en local, `npm run build` para armarlo
en `_site/`. Cada push a `main` publica en GitHub Pages. El `sitemap.xml` se genera solo; la fecha
de cada página sale de `updated` en su front matter.

## Estructura

- `/index.html` — Home (lead + evaluador)
- Páginas SEO (cada una con `index.html`):
  - `/alineadores-invisibles-palermo/`
  - `/ortodoncia-invisible-precios/`
  - `/apinamiento-alineadores/`
  - `/diastemas-alineadores/`
  - `/mordida-cruzada-alineadores/`
  - `/sobremordida-mordida-abierta-prognatismo/`
  - `/invisalign-vs-alineadores/`
  - `/teleconsulta-ortodoncia/`
  - `/nosotros/`
  - `/servicios/`, `/implantes-dentales/`, `/carillas-y-coronas/` (y sus versiones en `/en/`)
- Páginas de pacientes (bloqueadas para SEO por `robots.txt` y `noindex`):
  - `/blanqueamiento.html`
  - `/contenciones.html`
  - `/fonoaudiologia.html`

## SEO técnico incluido

- `robots.txt` con sitemap y bloqueo de páginas de pacientes
- `sitemap.xml`
- `<link rel="canonical">`, metadescripción, Open Graph y Twitter Cards
- JSON-LD (`Dentist` + `FAQPage`) en las páginas indexables

## Desarrollo local

```bash
npm ci
npm run dev
```

Abrir:
- `http://localhost:8080/`

## Deploy

Push a `main`: el workflow `.github/workflows/build.yml` arma el sitio y lo publica en GitHub Pages.
El dominio sale de `src/static/CNAME`.

