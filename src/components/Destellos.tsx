// Pequeños destellos que aparecen mientras la persona se desplaza por la página.
// Son decorativos: no reciben clics, son pocos a la vez y no aparecen si el sistema pide menos movimiento.
import React, { useEffect, useRef } from 'react';

const COLORES = ['#FFFFFF', '#34D399', '#38BDF8', '#FBBF24', '#A78BFA'];
const MAXIMO = 14; // a la vez
const CADA_MS = 85; // como mucho uno cada tanto

// Etiquetas que son (o llevan) contenido: sobre ellas no se dibuja.
const CONTENIDO = new Set(['P', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'SPAN', 'A', 'BUTTON', 'LI', 'STRONG', 'B', 'EM', 'LABEL', 'INPUT', 'TEXTAREA', 'SELECT', 'IMG', 'SVG', 'svg', 'path', 'CANVAS', 'VIDEO', 'SUMMARY', 'TD', 'TH', 'CODE', 'SMALL', 'FIGCAPTION']);
const libre = (x: number, y: number): boolean => {
  const el = document.elementFromPoint(x, y);
  if (!el) return false;
  if (CONTENIDO.has(el.tagName) || el.closest('a, button, svg, canvas, video, [role="dialog"]')) return false;
  // Un contenedor con texto suelto adentro también cuenta como texto.
  return !Array.from(el.childNodes).some((n) => n.nodeType === Node.TEXT_NODE && (n.textContent ?? '').trim() !== '');
};
/** Busca un punto de la pantalla que no tenga texto ni imágenes alrededor. */
const lugarSinTexto = (): { x: number; y: number } | null => {
  const ancho = window.innerWidth;
  const alto = window.innerHeight;
  for (let intento = 0; intento < 8; intento++) {
    const x = ancho * (0.03 + Math.random() * 0.94);
    const y = alto * (0.08 + Math.random() * 0.84);
    // El punto y un margen a su alrededor tienen que estar libres.
    // Se revisa una grilla fina (cada 8 px, 24 px para cada lado): un renglón de letra chica no se escapa entre dos puntos.
    let ok = true;
    for (let dx = -24; dx <= 24 && ok; dx += 8) for (let dy = -24; dy <= 24 && ok; dy += 8) ok = libre(x + dx, y + dy);
    // Tampoco sobre lo que queda fijo en pantalla (barra de arriba, menú del costado, Marcio):
    // el destello se mueve con la página y terminaría pasándoles por encima.
    if (ok) {
      for (let e: Element | null = document.elementFromPoint(x, y); e && ok; e = e.parentElement) {
        const pos = getComputedStyle(e).position;
        if (pos === 'fixed' || pos === 'sticky') ok = false;
      }
    }
    if (ok) return { x, y };
  }
  return null;
};

export const Destellos: React.FC = () => {
  const capa = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    let ultimo = 0;
    let ultimaY = window.scrollY;
    const alScrollear = () => {
      const ahora = performance.now();
      const y = window.scrollY;
      const movio = Math.abs(y - ultimaY);
      ultimaY = y;
      const el = capa.current;
      if (!el || movio < 2 || ahora - ultimo < CADA_MS || el.childElementCount >= MAXIMO) return;
      ultimo = ahora;
      const lado = 6 + Math.random() * 10;
      const lugar = lugarSinTexto();
      if (!lugar) return; // esta vez no hubo un hueco libre: no se dibuja
      const d = document.createElement('span');
      d.className = 'destello';
      // Se anota en coordenadas de la página (no de la pantalla): así el destello queda pegado a ese hueco
      // y se va con él al seguir bajando, en vez de quedarse quieto mientras el texto le pasa por debajo.
      d.style.left = `${lugar.x + window.scrollX - lado / 2}px`;
      d.style.top = `${lugar.y + window.scrollY - lado / 2}px`;
      d.style.width = d.style.height = `${lado}px`;
      d.style.color = COLORES[Math.floor(Math.random() * COLORES.length)];
      d.style.setProperty('--giro', `${Math.random() * 90 - 45}deg`);
      d.addEventListener('animationend', () => d.remove(), { once: true });
      el.appendChild(d);
    };
    window.addEventListener('scroll', alScrollear, { passive: true });
    return () => window.removeEventListener('scroll', alScrollear);
  }, []);

  return <div ref={capa} aria-hidden="true" className="absolute top-0 left-0 w-full h-0 z-30 pointer-events-none" />;
};
