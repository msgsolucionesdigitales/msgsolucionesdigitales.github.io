import type { NextConfig } from 'next';

// El sitio se publica en GitHub Pages: es 100% estático (`next build` genera out/).
// trailingSlash: cada página sale como carpeta/index.html, que es lo que GitHub Pages sirve sin redirecciones raras.
const enDesarrollo = process.env.NODE_ENV === 'development';

const config: NextConfig = {
  output: enDesarrollo ? undefined : 'export',
  trailingSlash: true,
  // GitHub Pages no tiene servidor de imágenes: se sirven tal cual.
  images: { unoptimized: true },
  // El asistente con IA corre en un servidor aparte (npm run server); en desarrollo se le pasa /api.
  // En producción no hay /api (static site): Marcio responde con su motor local.
  ...(enDesarrollo && {
    rewrites: async () => [{ source: '/api/:camino*', destination: 'http://localhost:3001/api/:camino*' }],
  }),
};

export default config;
