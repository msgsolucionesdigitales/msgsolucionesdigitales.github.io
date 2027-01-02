import { hrefDe, type Ruta } from '../rutasDatos';

// Fuente única de título y descripción de cada página. La usa App.tsx al navegar y
// scripts/generar-paginas.ts al compilar, para que cada ruta tenga su propio HTML con
// sus metadatos (Google y las vistas previas de WhatsApp no ejecutan el JavaScript).

// Dominio definitivo: sin www, que es a donde redirige el sitio. canonical, og:url,
// robots.txt y sitemap.xml tienen que usar este mismo.
export const SITIO = 'https://msgsolucionesdigitales.com.ar';

// Títulos y descripciones pensados para cómo busca la gente en Google: qué hacemos + para quién + dónde.
// El título va primero con lo que se busca y cierra con la marca; la descripción es el texto gris del resultado.
export const TITULO_INICIO = 'MSG Soluciones Digitales | Software a medida, automatización y ciberseguridad en Rosario';
export const DESCRIPCION_INICIO = 'Desarrollo de software a medida, páginas web, tiendas online, bots de WhatsApp, automatización y ciberseguridad para PyMEs e industrias. Startup colaborativa de modalidad remota nacida en Rosario, Argentina. Diagnóstico inicial gratuito.';

export const META_PAGINAS: Record<Exclude<Ruta, '/'>, { titulo: string; descripcion: string }> = {
  '/servicios': { titulo: 'Servicios: software a medida, páginas web, bots de WhatsApp y ciberseguridad', descripcion: 'Software a medida, páginas web, e-commerce, aplicaciones móviles, CRM, bots de WhatsApp, automatizaciones, ciberseguridad, campañas en Meta y Google Ads e identidad visual para PyMEs e industrias. Empezamos con un diagnóstico inicial gratuito.' },
  '/productos': { titulo: 'Golondrina y CHAJÁ: automatización y seguridad para tu empresa', descripcion: 'Productos propios de MSG Soluciones Digitales: Golondrina Automatización avisa por WhatsApp cuando algo falla en tu planta y CHAJÁ cuida tu red y tus equipos. Probá los simuladores y mirá los equipos en 3D.' },
  '/proyectos': { titulo: 'Sistemas para comercios: punto de venta, gestión, reservas y catálogo online', descripcion: 'Sistemas que adaptamos a cada negocio: punto de venta para comercios, gestión comercial, reservas de canchas, catálogo online y chatbot con inteligencia artificial. Miralos funcionando en video.' },
  '/paginas-web': { titulo: 'Páginas web realizadas y SEO para tu negocio', descripcion: 'Mirá páginas web que hicimos, por qué conviene que tu negocio tenga la suya y cómo el SEO ayuda a que te encuentren en Google. Diagnóstico inicial gratuito.' },
  '/presupuesto': { titulo: 'Presupuesto y precios: página web, software a medida y automatización', descripcion: 'Armá tu presupuesto en tres pasos y mirá precios de referencia de páginas web, software a medida, bots de WhatsApp, automatizaciones y combos para PyMEs. El precio final se confirma después del diagnóstico inicial gratuito.' },
  '/tecnologias': { titulo: 'Tecnologías', descripcion: 'Las tecnologías con las que trabajamos.' },
  '/nosotros': { titulo: 'Quiénes somos: startup de software y automatización de Rosario', descripcion: 'Somos una startup colaborativa de modalidad remota nacida en Rosario: ingenieros y profesionales de desarrollo, testing, UX/UI y ciberseguridad.' },
  '/contacto': { titulo: 'Contacto: pedí tu diagnóstico inicial gratuito', descripcion: 'Escribinos por WhatsApp o e-mail y contanos qué necesita tu negocio: software, página web, automatización o ciberseguridad. El diagnóstico inicial es gratuito. Trabajamos en remoto, estés donde estés.' },
  '/blog': { titulo: 'Blog: automatización, ciberseguridad y software para PyMEs', descripcion: 'Notas cortas y prácticas para tu negocio: qué es un CRM, cómo automatizar tareas, cómo cuidar tus datos y cuándo conviene un sistema a medida.' },
};

export const tituloDe = (ruta: Ruta) => (ruta === '/' ? TITULO_INICIO : `${META_PAGINAS[ruta].titulo} | MSG Soluciones Digitales`);
export const descripcionDe = (ruta: Ruta) => (ruta === '/' ? DESCRIPCION_INICIO : META_PAGINAS[ruta].descripcion);
export const urlDe = (ruta: Ruta) => SITIO + hrefDe(ruta);

export const TITULO_NO_ENCONTRADA = 'Página no encontrada · MSG Soluciones Digitales';
