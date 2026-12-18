# Portafolio · Valentina Garzón Pérez

Portafolio de diseño **UX/UI y de producto** con enfoque en **experiencias interactivas** para marcas, patrimonio cultural y problemáticas sociales. Bilingüe (español / inglés).

Sitio publicado: <https://valengp2006.github.io/Portafolio/>

## Inicio (rediseño «experiencia»)

`/es/` y `/en/` muestran el rediseño (`src/views/Experience.astro`): hero, pila 3D de proyectos (`ProjectDeck.astro`), fichas (`ProjectSheets.astro`) y Sobre mí, Servicios y Contacto (`HomeSections.astro`). El diseño anterior queda en `/es/clasico/` y `/en/classic/`. Usa GSAP.

Debajo de la pila va `MoreProjects.astro`. Un proyecto nuevo necesita además su imagen para compartir en `public/images/og/<slug>.jpg` (1200×630) y, si no es `tier: 1`, su miniatura en `public/images/experiencia/<slug>.webp`.

## Stack

- [Astro](https://astro.build) 7 (sitio estático, sin framework de UI)
- Node.js ≥ 22.12
- Despliegue en GitHub Pages con GitHub Actions (`.github/workflows/astro.yml`) al hacer push a `main`
