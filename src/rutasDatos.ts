// Rutas del sitio: datos puros, sin hooks, para que los usen también las páginas del servidor
// (metadatos, sitemap, atajos). La navegación está en rutas.ts.

export type Ruta = '/' | '/servicios' | '/productos' | '/presupuesto' | '/tecnologias' | '/nosotros' | '/contacto' | '/blog';

export const RUTAS: Ruta[] = ['/', '/servicios', '/productos', '/presupuesto', '/tecnologias', '/nosotros', '/contacto', '/blog'];

// Una dirección que no existe. Antes se mostraba la portada y la URL pasaba a "/",
// así que un link roto parecía andar y nadie se enteraba.
export const NO_ENCONTRADA = 'no-encontrada';
export type RutaVista = Ruta | typeof NO_ENCONTRADA;

// Direcciones cortas para compartir por WhatsApp, Instagram o un QR (msgsolucionesdigitales.com.ar/golondrina, etc.).
// Cada atajo es una página propia (src/app/[atajo]) que lleva a la real y baja a la sección.
export const ATAJOS: Record<string, [Ruta, string]> = {
  '/golondrina': ['/productos', 'aplicaciones-golondrina'],
  '/probar-golondrina': ['/productos', 'aplicaciones-golondrina'],
  '/golondrina-personal': ['/productos', 'golondrina-personal-demo'],
  '/equipos-3d': ['/productos', 'hardware-studio-3d'],
  '/chaja': ['/productos', 'hardware-studio-3d'],
  '/mostrador': ['/servicios', 'servicio-bots-whatsapp'],
  // La sección Sistemas se retiró: quien llegue con la dirección vieja (Google, un link compartido) va a software a medida.
  '/proyectos': ['/servicios', 'servicio-software-a-medida'],
  '/soporte': ['/', 'soporte'],
  '/combos': ['/presupuesto', 'combos'],
  '/precios': ['/presupuesto', ''],
  '/equipo': ['/nosotros', ''],
};

// Dirección pública de una ruta. Con barra final porque así exporta Next (servicios/index.html)
// y así la sirve GitHub Pages sin redirigir.
export const hrefDe = (ruta: Ruta, hash = '') => (ruta === '/' ? '/' : `${ruta}/`) + (hash ? `#${hash}` : '');

export const normalizar = (p: string): RutaVista => {
  const limpio = (p.replace(/\/+$/, '') || '/') as Ruta;
  return RUTAS.includes(limpio) ? limpio : NO_ENCONTRADA;
};
