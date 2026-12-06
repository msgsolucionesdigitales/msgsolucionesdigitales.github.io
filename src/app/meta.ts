import type { Metadata } from 'next';
import type { Ruta } from '../rutasDatos';
import { descripcionDe, tituloDe, urlDe } from '../data/paginas';

// Título, descripción y canonical de cada página (data/paginas.ts es la fuente única).
// Van en el HTML exportado: Google y las vistas previas de WhatsApp los leen sin ejecutar JavaScript.
export const metaDe = (ruta: Ruta): Metadata => {
  const title = tituloDe(ruta);
  const description = descripcionDe(ruta);
  const url = urlDe(ruta);
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: 'website', locale: 'es_AR', siteName: 'MSG Soluciones Digitales', images: [{ url: '/og-image.jpg', width: 1200, height: 630 }] },
    twitter: { card: 'summary_large_image', title, description, images: ['/og-image.jpg'] },
  };
};
