import type { MetadataRoute } from 'next';
import { RUTAS } from '../rutasDatos';
import { urlDe } from '../data/paginas';
import { PAGINAS_SERVICIOS, urlServicio } from '../data/serviciosPaginas';

// Se genera al compilar a partir de las rutas reales: no se desactualiza al sumar una página.
export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const paginas: MetadataRoute.Sitemap = RUTAS.filter((r) => r !== '/proyectos').map((ruta) => ({
    url: urlDe(ruta),
    changeFrequency: 'weekly',
    priority: ruta === '/' ? 1 : 0.8,
  }));
  // La página propia de cada servicio.
  const servicios: MetadataRoute.Sitemap = PAGINAS_SERVICIOS.map((p) => ({
    url: urlServicio(p.slug),
    changeFrequency: 'monthly',
    priority: 0.7,
  }));
  return [...paginas, ...servicios];
}
