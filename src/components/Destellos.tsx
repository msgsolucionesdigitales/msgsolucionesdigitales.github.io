// Pequeños destellos que aparecen mientras la persona se desplaza por la página.
// Son decorativos: no reciben clics, son pocos a la vez y no aparecen si el sistema pide menos movimiento.
import React, { useEffect, useRef } from 'react';

const COLORES = ['#FFFFFF', '#34D399', '#38BDF8', '#FBBF24', '#A78BFA'];
const MAXIMO = 14; // a la vez
const CADA_MS = 85; // como mucho uno cada tanto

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
      const d = document.createElement('span');
      const lado = 6 + Math.random() * 10;
      d.className = 'destello';
      d.style.left = `${4 + Math.random() * 92}%`;
      d.style.top = `${8 + Math.random() * 84}%`;
      d.style.width = d.style.height = `${lado}px`;
      d.style.color = COLORES[Math.floor(Math.random() * COLORES.length)];
      d.style.setProperty('--giro', `${Math.random() * 90 - 45}deg`);
      d.addEventListener('animationend', () => d.remove(), { once: true });
      el.appendChild(d);
    };
    window.addEventListener('scroll', alScrollear, { passive: true });
    return () => window.removeEventListener('scroll', alScrollear);
  }, []);

  return <div ref={capa} aria-hidden="true" className="fixed inset-0 z-30 pointer-events-none overflow-hidden" />;
};
