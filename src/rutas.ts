import { mailtoLink, SOPORTE_EMAIL } from './data/contact';
import { useEffect, useState } from 'react';

// Navegación simple entre páginas sin librerías: el inicio es un resumen corto y lo pesado
// (simuladores, 3D, presupuesto, tecnologías) vive en páginas propias.
// Cada ruta tiene su propio HTML generado al compilar (scripts/generar-paginas.ts) para que el
// servidor responda 200; cualquier otra dirección cae en 404.html y acá se muestra "no encontrada".

export type Ruta = '/' | '/servicios' | '/productos' | '/proyectos' | '/presupuesto' | '/tecnologias' | '/nosotros' | '/contacto' | '/blog';

export const RUTAS: Ruta[] = ['/', '/servicios', '/productos', '/proyectos', '/presupuesto', '/tecnologias', '/nosotros', '/contacto', '/blog'];

// Una dirección que no existe. Antes se mostraba la portada y la URL pasaba a "/",
// así que un link roto parecía andar y nadie se enteraba.
export const NO_ENCONTRADA = 'no-encontrada';
export type RutaVista = Ruta | typeof NO_ENCONTRADA;

// Direcciones cortas para compartir por WhatsApp, Instagram o un QR (msgsolucionesdigitales.github.io/golondrina, etc.).
// Al entrar se cambian por la página real y se baja a la sección.
export const ATAJOS: Record<string, [Ruta, string]> = {
  '/golondrina': ['/productos', 'aplicaciones-golondrina'],
  '/probar-golondrina': ['/productos', 'aplicaciones-golondrina'],
  '/golondrina-personal': ['/productos', 'golondrina-personal-demo'],
  '/equipos-3d': ['/productos', 'hardware-studio-3d'],
  '/chaja': ['/productos', 'hardware-studio-3d'],
  '/mostrador': ['/productos', 'mostrador-demo'],
  '/soporte': ['/', 'soporte'],
  '/combos': ['/presupuesto', 'combos'],
  '/precios': ['/presupuesto', ''],
  '/equipo': ['/nosotros', ''],
};

if (typeof window !== 'undefined') {
  const atajo = ATAJOS[window.location.pathname.replace(/\/+$/, '').toLowerCase()];
  if (atajo) window.history.replaceState({}, '', atajo[0] + (atajo[1] ? `#${atajo[1]}` : ''));
}

const normalizar = (p: string): RutaVista => {
  const limpio = (p.replace(/\/+$/, '') || '/') as Ruta;
  return RUTAS.includes(limpio) ? limpio : NO_ENCONTRADA;
};

// En qué página vive cada sección (id del elemento). Lo que no está acá se busca en la página actual o en el inicio.
const PAGINA_DE: Record<string, Ruta> = {
  inicio: '/', 'jar-2026': '/', 'que-hacemos': '/', 'productos-inicio': '/', equipo: '/', 'saber-mas': '/', 'contacto-rapido': '/',
  servicios: '/servicios', 'como-trabajamos': '/nosotros',
  proyectos: '/proyectos',
  contacto: '/contacto', 'consulta-directa': '/contacto',
  productos: '/productos', 'golondrina-personal-demo': '/productos', 'mostrador-demo': '/productos', 'punto-de-venta-demo': '/productos', 'gestion-comercial-demo': '/productos', 'reservas-canchas-demo': '/productos', 'catalogo-aberturas-demo': '/productos', 'hardware-studio-3d': '/productos', 'visor-equipo-3d': '/productos',
  'aplicaciones-golondrina': '/productos', 'aviso-seguridad': '/productos', 'tablero-golondrina': '/productos', 'precios-golondrina': '/productos',
  facturacion: '/presupuesto', combos: '/presupuesto',
  'por-que-elegirnos': '/', 'combos-inicio': '/', 'videos-productos': '/', asistentes: '/', 'mapa-equipo': '/', blog: '/blog',
  stack: '/tecnologias',
  'sobre-nosotros': '/nosotros', 'nacimos-en-rosario': '/nosotros',
};

const paginaDe = (id: string): Ruta | undefined => {
  if (PAGINA_DE[id]) return PAGINA_DE[id];
  if (id.startsWith('servicio-')) return '/servicios';
  if (id.startsWith('producto-')) return '/productos';
  if (id.startsWith('paso-')) return '/nosotros';
  return undefined;
};

const EVENTO = 'cambio-de-ruta';

export const rutaActual = (): RutaVista => (typeof window === 'undefined' ? '/' : normalizar(window.location.pathname));

// /servicios/ se corrige a /servicios para que Google no vea la misma página en dos URLs.
// Una dirección inexistente se deja como está: se ve el aviso de "no encontrada" con la URL que escribió.
const corregirURL = () => {
  const { pathname, search, hash } = window.location;
  const ruta = rutaActual();
  if (ruta !== NO_ENCONTRADA && pathname !== ruta) window.history.replaceState(window.history.state, '', ruta + search + hash);
};

export const navegar = (ruta: Ruta, hash = '') => {
  const destino = ruta + (hash ? `#${hash}` : '');
  if (window.location.pathname + window.location.hash !== destino) {
    window.history.pushState({}, '', destino);
  }
  window.dispatchEvent(new Event(EVENTO));
  // 'instant' a propósito: con scroll-smooth en <html>, la página nueva se veía "pasar" de abajo hacia arriba.
  if (!hash) window.scrollTo({ top: 0, behavior: 'instant' });
  // Con ancla (por ejemplo /presupuesto#combos): se va a esa parte de la página nueva.
  else window.setTimeout(() => esperarYScrollear(hash, false, 'start', false), 0);
};

export const useRuta = (): RutaVista => {
  const [ruta, setRuta] = useState<RutaVista>(rutaActual());
  useEffect(() => {
    corregirURL();
    const actualizar = () => setRuta(rutaActual());
    window.addEventListener('popstate', actualizar);
    window.addEventListener(EVENTO, actualizar);
    return () => {
      window.removeEventListener('popstate', actualizar);
      window.removeEventListener(EVENTO, actualizar);
    };
  }, []);
  return ruta;
};

const resaltarEl = (el: Element) => {
  // Las tarjetas de servicio titilan al llegar: el borde parpadea tres veces con el color de la tarjeta.
  if (el.id.startsWith('servicio-') && typeof (el as HTMLElement).animate === 'function') {
    const h = el as HTMLElement;
    const color = getComputedStyle(h).borderTopColor;
    const apagado = `0 0 0 0 ${color}`;
    const prendido = `0 0 0 3px ${color}, 0 0 26px 4px ${color}`;
    window.setTimeout(() => {
      h.animate(
        [{ boxShadow: apagado }, { boxShadow: prendido }, { boxShadow: apagado }, { boxShadow: prendido }, { boxShadow: apagado }, { boxShadow: prendido }, { boxShadow: apagado }],
        { duration: 1800, easing: 'ease-in-out' },
      );
    }, 700);
    return;
  }
  // Las secciones no se iluminan al llegar (se veía como una línea brillante arriba).
  if (el) return;
  if (typeof (el as HTMLElement).animate !== 'function') return;
  window.setTimeout(() => {
    (el as HTMLElement).animate(
      [{ boxShadow: '0 0 0 2px rgba(94,147,255,0.9)' }, { boxShadow: '0 0 0 2px rgba(94,147,255,0)' }],
      { duration: 1600, easing: 'ease-out' }
    );
  }, 500);
};

// Margen para que el header fijo no tape el título de la sección. Se calcula acá y no con
// scroll-mt-* en cada sección: había valores distintos y algunas quedaban debajo del header.
const MARGEN_SOBRE_SECCION = 16;

// suave = true: desliza (dentro de la misma página). false: aparece directo ahí (al cambiar de página),
// para que no se vea la página nueva deslizándose desde arriba.
const scrollearA = (el: Element, bloque: ScrollLogicalPosition, suave: boolean) => {
  // Si el destino está dentro de un bloque plegado del celular (PlegableMovil), primero se abre
  // y después se scrollea: si no, el elemento está oculto y el botón "no lleva a ningún lado".
  const plegado = el.closest('[data-plegable="cerrado"]');
  if (plegado) {
    plegado.dispatchEvent(new CustomEvent('abrir-plegable'));
    window.setTimeout(() => requestAnimationFrame(() => scrollearA(el, bloque, suave)), 150);
    return;
  }
  const behavior: ScrollBehavior = suave ? 'smooth' : 'instant';
  if (bloque !== 'start') {
    el.scrollIntoView({ behavior, block: bloque });
    return;
  }
  const alturaHeader = document.querySelector('header')?.getBoundingClientRect().height ?? 80;
  const top = el.getBoundingClientRect().top + window.scrollY - alturaHeader - MARGEN_SOBRE_SECCION;
  window.scrollTo({ top: Math.max(0, top), behavior });
};

// Espera a que el elemento exista (la página nueva tarda un instante en dibujarse) y scrollea hasta él.
const esperarYScrollear = (id: string, resaltar: boolean, bloque: ScrollLogicalPosition, suave = true) => {
  let intentos = 0;
  const probar = () => {
    const el = document.getElementById(id);
    if (el) {
      scrollearA(el, bloque, suave);
      if (resaltar) resaltarEl(el);
      // La página nueva puede terminar de cargar partes después (y correr todo hacia abajo):
      // se vuelve a acomodar un par de veces, salvo que la persona ya esté moviendo la pantalla.
      if (bloque === 'start') {
        let movio = false;
        const marca = () => { movio = true; };
        window.addEventListener('wheel', marca, { passive: true, once: true });
        window.addEventListener('touchmove', marca, { passive: true, once: true });
        window.addEventListener('keydown', marca, { once: true });
        [350, 900, 1600].forEach((ms) => window.setTimeout(() => {
          if (movio || !el.isConnected) return;
          const alto = document.querySelector('header')?.getBoundingClientRect().height ?? 80;
          const margen = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
          const corrido = el.getBoundingClientRect().top - Math.max(alto + 12, margen);
          if (Math.abs(corrido) > 12) scrollearA(el, bloque, false);
        }, ms));
      }
      return;
    }
    // Hasta 5 s: las páginas pesadas se descargan aparte y en un celular con 3G tardan.
    if (++intentos < 100) window.setTimeout(probar, 50);
  };
  probar();
};

// Lleva a una sección esté en la página que esté.
// Soporte técnico no es una sección: es el panel que sale del costado (lo maneja el asistente).
export const EVENTO_SOPORTE = 'abrir-soporte';
// Soporte técnico: abre un e-mail al área de soporte (Gmail, en el navegador) con el mensaje ya armado.
export const MENSAJE_SOPORTE = 'Hola, soy el cliente: [nombre], contraté este [servicio o producto] en la fecha: [fecha] y tengo el siguiente problema: ';
export const enlaceSoporte = () => mailtoLink(SOPORTE_EMAIL, 'Soporte técnico - MSG Soluciones Digitales', MENSAJE_SOPORTE);
export const abrirSoporte = () => {
  const url = enlaceSoporte();
  // En el celular es un mailto: se abre en la misma pestaña para que el teléfono lance su app de correo.
  if (url.startsWith('mailto:')) { window.location.href = url; return; }
  // En la compu: Gmail en una pestaña nueva; si el navegador la bloquea, en la misma.
  const pestana = window.open(url, '_blank');
  if (pestana) pestana.opener = null;
  else window.location.assign(url);
};

export const irA = (id: string, resaltar = false, bloque: ScrollLogicalPosition = 'start') => {
  if (id === 'soporte') {
    abrirSoporte();
    return;
  }
  const destino = paginaDe(id);
  const actual = rutaActual();
  if (destino && destino !== actual) {
    navegar(destino, id === 'inicio' ? '' : id);
    if (id !== 'inicio') esperarYScrollear(id, resaltar, bloque, false);
    return;
  }
  if (id === 'inicio') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  esperarYScrollear(id, resaltar, bloque);
};

// Links <a href="/productos"> o <a href="#contacto"> en cualquier parte de la web pasan por acá.
// #arrepentimiento y #baja se dejan como están porque abren su propia ventana.
if (typeof window !== 'undefined' && !(window as unknown as { __rutasListas?: boolean }).__rutasListas) {
  (window as unknown as { __rutasListas?: boolean }).__rutasListas = true;
  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = (e.target as Element | null)?.closest?.('a');
    if (!a || a.target === '_blank') return;
    const href = a.getAttribute('href') || '';
    if (href.startsWith('#')) {
      const id = href.slice(1);
      if (!id || id === 'arrepentimiento' || id === 'baja') return;
      e.preventDefault();
      irA(id);
      return;
    }
    if (href.startsWith('/') && !href.startsWith('//')) {
      const [camino, hash] = href.split('#');
      if (!RUTAS.includes(camino as Ruta)) return; // PDFs y otros archivos
      e.preventDefault();
      if (hash) irA(hash);
      else navegar(camino as Ruta);
    }
  });
  // Al entrar directo con /productos#hardware-studio-3d, ir a esa parte.
  window.addEventListener('load', () => {
    const h = window.location.hash.slice(1);
    if (h === 'soporte') abrirSoporte();
    else if (h && h !== 'arrepentimiento' && h !== 'baja') esperarYScrollear(h, false, 'start', false);
  });
}
