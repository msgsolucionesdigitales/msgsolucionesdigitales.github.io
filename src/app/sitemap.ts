import type { MetadataRoute } from 'next';
import { RUTAS } from '../rutasDatos';
import { urlDe } from '../data/paginas';

// Se genera al compilar a partir de las rutas reales: no se desactualiza al sumar una página.
export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return RUTAS.map((ruta) => ({
    url: urlDe(ruta),
    changeFrequency: 'weekly',
    priority: ruta === '/' ? 1 : 0.8,
  }));
}
