// Lo que pasa mientras la persona se desplaza por la página (reemplaza a los destellos):
//  1. una línea de avance debajo de la barra de arriba,
//  2. un botón «volver arriba» con un anillo que se completa,
//  3. un subrayado que se dibuja en cada título al entrar en pantalla,
//  4. un resplandor de fondo, muy suave, que va cambiando de color,
//  5. el logo de la barra, que se inclina apenas al moverse y vuelve a su lugar.
// Nada de esto se dibuja encima del texto.
import React, { useEffect, useRef, useState } from 'react';
import { ArrowUp } from 'lucide-react';

const COLORES = ['#FBBF24', '#34D399', '#38BDF8', '#A78BFA']; // el orden de las áreas en la rueda
const RADIO = 20;
const LARGO = 2 * Math.PI * RADIO;

export const EfectosScroll: React.FC<{ ruta: string }> = ({ ruta }) => {
  const [avance, setAvance] = useState(0); // 0 a 1
  const [altoBarra, setAltoBarra] = useState(0);
  const resplandor = useRef<HTMLDivElement>(null);

  // 1, 2, 4 y 5: todo sale de cuánto se bajó.
  useEffect(() => {
    const quieto = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    let pedido = 0;
    let ultimaY = window.scrollY;
    let vuelve = 0;
    const logo = () => document.querySelector<HTMLElement>('header img, header svg');
    const medir = () => {
      pedido = 0;
      const total = document.documentElement.scrollHeight - window.innerHeight;
      const y = window.scrollY;
      const a = total > 0 ? Math.min(1, Math.max(0, y / total)) : 0;
      setAvance(a);
      setAltoBarra(document.querySelector('header')?.getBoundingClientRect().bottom ?? 0);
      const color = COLORES[Math.min(COLORES.length - 1, Math.floor(a * COLORES.length))];
      resplandor.current?.style.setProperty('--tono', color);
      if (!quieto) {
        // El logo se inclina según la velocidad (como mucho 14°) y vuelve solo al frenar.
        const l = logo();
        if (l) {
          const giro = Math.max(-14, Math.min(14, (y - ultimaY) * 0.35));
          l.style.transition = 'transform 0.25s ease-out';
          l.style.transform = `rotate(${giro}deg)`;
          window.clearTimeout(vuelve);
          vuelve = window.setTimeout(() => { l.style.transition = 'transform 0.6s cubic-bezier(0.2, 1.4, 0.4, 1)'; l.style.transform = 'rotate(0deg)'; }, 140);
        }
      }
      ultimaY = y;
    };
    const pedir = () => { if (!pedido) pedido = requestAnimationFrame(medir); };
    medir();
    window.addEventListener('scroll', pedir, { passive: true });
    window.addEventListener('resize', pedir);
    const cada = window.setInterval(pedir, 800); // la página puede crecer cuando termina de cargar
    return () => {
      window.removeEventListener('scroll', pedir);
      window.removeEventListener('resize', pedir);
      window.clearInterval(cada);
      window.clearTimeout(vuelve);
      cancelAnimationFrame(pedido);
      const l = logo();
      if (l) l.style.transform = '';
    };
  }, [ruta]);

  // 3: el subrayado de los títulos.
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(
      (entradas) => entradas.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add('trazado');
        obs.unobserve(e.target);
      }),
      { rootMargin: '0px 0px -12% 0px', threshold: 0.6 },
    );
    let n = 0;
    const marcar = () => {
      document.querySelectorAll<HTMLElement>('main section h2').forEach((h) => {
        if (h.dataset.traza || h.closest('[role="dialog"], li, button, a')) return;
        h.dataset.traza = '1';
        h.classList.add('titulo-traza');
        if (getComputedStyle(h).textAlign === 'center') h.classList.add('titulo-traza-centro');
        h.style.setProperty('--traza', COLORES[n++ % COLORES.length]);
        obs.observe(h);
      });
    };
    marcar();
    const t1 = window.setTimeout(marcar, 600);
    const t2 = window.setTimeout(marcar, 1800);
    return () => { window.clearTimeout(t1); window.clearTimeout(t2); obs.disconnect(); };
  }, [ruta]);

  const arriba = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  const colorActual = COLORES[Math.min(COLORES.length - 1, Math.floor(avance * COLORES.length))];

  return (
    <>
      {/* 4. Resplandor de fondo: detrás de todo, casi imperceptible */}
      <div ref={resplandor} aria-hidden="true" className="resplandor-scroll fixed inset-0 z-0 pointer-events-none" />

      {/* 1. Línea de avance, pegada debajo de la barra de arriba: cuatro tramos, uno por color */}
      <div aria-hidden="true" className="fixed left-0 right-0 z-[51] h-[3px] pointer-events-none" style={{ top: altoBarra }}>
        <div
          className="h-full origin-left"
          style={{
            width: `${avance * 100}%`,
            backgroundImage: `linear-gradient(90deg, ${COLORES.map((c, i) => `${c} ${i * 25}vw, ${c} ${(i + 1) * 25}vw`).join(', ')})`,
            backgroundSize: '100vw 100%',
            backgroundRepeat: 'no-repeat',
          }}
        />
      </div>

      {/* 2. Volver arriba, con el anillo que muestra cuánto se recorrió */}
      <button
        type="button"
        onClick={arriba}
        aria-label={`Volver arriba (recorriste el ${Math.round(avance * 100)}% de la página)`}
        className={`fixed z-40 left-3 lg:left-[15rem] bottom-20 lg:bottom-6 w-12 h-12 rounded-full bg-[#071426] border border-slate-700 text-white flex items-center justify-center cursor-pointer transition-all duration-300 hover:border-white ${avance > 0.08 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3 pointer-events-none'}`}
        tabIndex={avance > 0.08 ? 0 : -1}
      >
        <svg viewBox="0 0 48 48" className="absolute inset-0 w-full h-full -rotate-90" aria-hidden="true">
          <circle cx="24" cy="24" r={RADIO} fill="none" stroke="#1C3557" strokeWidth="3" />
          <circle cx="24" cy="24" r={RADIO} fill="none" stroke={colorActual} strokeWidth="3" strokeLinecap="round" strokeDasharray={LARGO} strokeDashoffset={LARGO * (1 - avance)} style={{ transition: 'stroke 0.6s' }} />
        </svg>
        <ArrowUp className="w-5 h-5 relative" />
      </button>
    </>
  );
};
