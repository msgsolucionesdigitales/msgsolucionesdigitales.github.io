# MSG Soluciones Digitales — sitio web

Next.js (App Router) + React 19 + TypeScript + Tailwind 4. Se exporta como sitio **estático** (`out/`) y se publica en GitHub Pages (rama `main`).

## Comandos

- `npm run dev` — desarrollo en http://localhost:3000
- `npm run build` — genera `out/` (un HTML por página, con su contenido, título y canonical)
- `npm run preview` — sirve `out/` en http://localhost:4173
- `npm run lint` — chequeo de tipos
- `npm run pruebas` — pruebas automáticas (Playwright) contra `out/`
- `npm run server` — API del asistente con IA (Gemini) en el puerto 3001; en desarrollo Next le pasa `/api`

## Estructura

- `src/app/` — una carpeta por página. `[atajo]/` son las direcciones cortas para QR y redes (`/golondrina`, `/combos`…), definidas en `src/rutasDatos.ts`.
- `src/components/Marco.tsx` — lo común a todas las páginas (menú, pie, Marcio).
- `src/rutas.ts` — `irA(id)` lleva a una sección esté en la página que esté.
- `src/data/paginas.ts` — título y descripción de cada página (fuente única).
- `src/data/precios.ts` — fuente única de precios.

## Publicar

`npm run build` y copiar el contenido de `out/` a la rama `main` (incluye `.nojekyll`, necesario para que GitHub Pages sirva la carpeta `_next/`).
