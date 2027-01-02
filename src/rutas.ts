import { whatsappLink } from './data/contact';
import { usePathname } from 'next/navigation';

// Navegación entre páginas: el inicio es un resumen corto y lo pesado (simuladores, 3D,
// presupuesto, tecnologías) vive en páginas propias. Cada ruta es una página de Next (src/app/)
// que se exporta como HTML estático con su contenido ya dibujado; cualquier otra dirección cae en 404.html.
// Este archivo suma lo que Next no trae: ir a una sección esté en la página que esté (irA) y
// que los <a href> comunes de toda la web naveguen sin recargar.

import { ATAJOS, NO_ENCONTRADA, RUTAS, hrefDe, normalizar, type Ruta, type RutaVista } from './rutasDatos';

export { ATAJOS, NO_ENCONTRADA, RUTAS, hrefDe, type Ruta, type RutaVista };

// En qué página vive cada sección (id del elemento). Lo que no está acá se busca en la página actual o en el inicio.
const PAGINA_DE: Record<string, Ruta> = {
  inicio: '/', 'jar-2026': '/', 'que-hacemos': '/', 'productos-inicio': '/', equipo: '/', 'saber-mas': '/', 'contacto-rapido': '/',
  servicios: '/servicios', 'como-trabajamos': '/nosotros',
  proyectos: '/proyectos', 'paginas-web-realizadas': '/paginas-web', 'por-que-una-web': '/paginas-web', 'que-es-el-seo': '/paginas-web',
  contacto: '/contacto', 'consulta-directa': '/contacto',
  productos: '/productos', 'golondrina-personal-demo': '/productos', 'mostrador-demo': '/proyectos', 'punto-de-venta-demo': '/proyectos', 'gestion-comercial-demo': '/proyectos', 'reservas-canchas-demo': '/proyectos', 'catalogo-aberturas-demo': '/proyectos', 'hardware-studio-3d': '/productos', 'visor-equipo-3d': '/productos',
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

// El router de Next sólo se consigue con un hook; PuenteRouter (en el layout) lo deja acá
// para que irA() y navegar() puedan usarlo desde cualquier lado, incluso fuera de React.
type RouterMinimo = { push: (href: string, o?: { scroll?: boolean }) => void; replace: (href: string, o?: { scroll?: boolean }) => void };
let router: RouterMinimo | null = null;
export const registrarRouter = (r: RouterMinimo) => {
  router = r;
};

export const navegar = (ruta: Ruta, hash = '', reemplazar = false) => {
  const destino = hrefDe(ruta, hash);
  // scroll: false porque el scroll lo maneja esta misma función (con el margen del header fijo).
  if (router) (reemplazar ? router.replace : router.push)(destino, { scroll: false });
  else window.location.assign(destino);
  // 'instant' a propósito: con scroll-smooth en <html>, la página nueva se veía "pasar" de abajo hacia arriba.
  if (!hash) window.scrollTo({ top: 0, behavior: 'instant' });
  // Con ancla (por ejemplo /presupuesto#combos): se va a esa parte de la página nueva.
  else window.setTimeout(() => esperarYScrollear(hash, false, 'start', false), 0);
};

export const useRuta = (): RutaVista => normalizar(usePathname() ?? '/');

// Aviso para lo que no es React (el asistente reacomoda su globo al cambiar de página).
export const avisarCambioDeRuta = () => window.dispatchEvent(new Event(EVENTO));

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

// Lleva a una parte de una página que no está en RUTAS (la página propia de un servicio).
let anclaEnCamino = false;
export const hayAnclaEnCamino = () => anclaEnCamino;
export const irAPagina = (href: string, ancla: string) => {
  anclaEnCamino = true;
  window.setTimeout(() => { anclaEnCamino = false; }, 2500);
  if (window.location.pathname !== href) {
    if (router) router.push(href, { scroll: false });
    else { window.location.assign(`${href}#${ancla}`); return; }
  }
  window.setTimeout(() => esperarYScrollear(ancla, true, 'start', false), 0);
};

// Lleva a una sección esté en la página que esté.
// Soporte técnico no es una sección: es el panel que sale del costado (lo maneja el asistente).
export const EVENTO_SOPORTE = 'abrir-soporte';
// Soporte técnico: abre WhatsApp con el mensaje ya armado para que el cliente complete sus datos.
export const MENSAJE_SOPORTE = 'Hola, soy el cliente: [nombre], contraté este [servicio o producto] en la fecha: [fecha] y tengo el siguiente problema: ';
export const enlaceSoporte = () => whatsappLink(MENSAJE_SOPORTE);
export const abrirSoporte = () => {
  const url = enlaceSoporte();
  // En una pestaña nueva; si el navegador la bloquea (o es un celular que abre la app), en la misma.
  const pestana = window.open(url, '_blank');
  if (pestana) pestana.opener = null;
  else window.location.assign(url);
};

// Aviso de adónde se está yendo: la página de Precios lo usa para mostrar Combos o el presupuestador en el celular.
export const EVENTO_DESTINO = 'msg-ir-a';
let destinoReciente = { id: '', cuando: 0 };
export const ultimoDestino = () => (Date.now() - destinoReciente.cuando < 4000 ? destinoReciente.id : '');
const avisarDestino = (id: string) => {
  destinoReciente = { id, cuando: Date.now() };
  if (typeof window !== 'undefined') window.dispatchEvent(new CustomEvent(EVENTO_DESTINO, { detail: id }));
};

export const irA = (id: string, resaltar = false, bloque: ScrollLogicalPosition = 'start') => {
  avisarDestino(id);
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
      const ruta = normalizar(camino);
      if (ruta === NO_ENCONTRADA) return; // PDFs y otros archivos
      e.preventDefault();
      if (hash) irA(hash);
      else navegar(ruta);
    }
  });
  // Al entrar directo con /productos#hardware-studio-3d, ir a esa parte.
  window.addEventListener('load', () => {
    const h = window.location.hash.slice(1);
    if (h === 'soporte') abrirSoporte();
    else if (h && h !== 'arrepentimiento' && h !== 'baja') esperarYScrollear(h, false, 'start', false);
  });
}
