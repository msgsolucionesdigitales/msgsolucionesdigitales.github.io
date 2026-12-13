import { hrefDe, type Ruta } from '../rutasDatos';

// Fuente única de título y descripción de cada página. La usa App.tsx al navegar y
// scripts/generar-paginas.ts al compilar, para que cada ruta tenga su propio HTML con
// sus metadatos (Google y las vistas previas de WhatsApp no ejecutan el JavaScript).

// Dominio definitivo: sin www, que es a donde redirige el sitio. canonical, og:url,
// robots.txt y sitemap.xml tienen que usar este mismo.
export const SITIO = 'https://msgsolucionesdigitales.github.io';

export const TITULO_INICIO = 'MSG Soluciones Digitales | Automatización | Ciberseguridad | Robótica | Electrónica | Machine Learning';
export const DESCRIPCION_INICIO = 'Startup colaborativa nacida en Rosario. Automatización inteligente, ciberseguridad, robótica a medida, electrónica y machine learning para empresas y la agroindustria. Diagnóstico inicial gratuito.';

export const META_PAGINAS: Record<Exclude<Ruta, '/'>, { titulo: string; descripcion: string }> = {
  '/servicios': { titulo: 'Servicios', descripcion: 'Automatizaciones, ciberseguridad, e-commerce, apps, CRM, bots de WhatsApp y robótica. Mirá qué hacemos y cómo trabajamos.' },
  '/productos': { titulo: 'Productos propios', descripcion: 'Golondrina Automatización, Golondrina Personal y CHAJÁ: nuestros sistemas y equipos propios. Probá las demos y miralos en 3D.' },
  '/proyectos': { titulo: 'Sistemas', descripcion: 'Sistemas que ofrecemos y adaptamos a cada negocio: chatbot con IA, punto de venta, gestión, reservas y catálogo.' },
  '/presupuesto': { titulo: 'Presupuesto', descripcion: 'Calculá cuánto cuesta lo que necesitás, con precios de referencia y combos.' },
  '/tecnologias': { titulo: 'Tecnologías', descripcion: 'Las tecnologías con las que trabajamos.' },
  '/nosotros': { titulo: 'Nosotros', descripcion: 'Somos una startup colaborativa nacida en Rosario. María Sofía Genta, fundadora y Técnica Superior en Análisis Funcional de Sistemas Informáticos: ciberseguridad, QA, automatización, electrónica y machine learning.' },
  '/contacto': { titulo: 'Contacto', descripcion: 'Contanos qué necesitás por WhatsApp o e-mail. El diagnóstico es sin costo.' },
  '/blog': { titulo: 'Blog', descripcion: 'Notas cortas y prácticas para tu negocio: automatización, ciberseguridad y más.' },
};

export const tituloDe = (ruta: Ruta) => (ruta === '/' ? TITULO_INICIO : `${META_PAGINAS[ruta].titulo} · MSG Soluciones Digitales`);
export const descripcionDe = (ruta: Ruta) => (ruta === '/' ? DESCRIPCION_INICIO : META_PAGINAS[ruta].descripcion);
export const urlDe = (ruta: Ruta) => SITIO + hrefDe(ruta);

export const TITULO_NO_ENCONTRADA = 'Página no encontrada · MSG Soluciones Digitales';
