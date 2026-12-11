'use client';

import React from 'react';

// Logos de los productos propios: mismo escudo de MSG Soluciones Digitales y la inicial
// dibujada como circuito (T de TERO Security). Golondrina usa su propio dibujo.
const ESCUDO = 'M 50 6 L 89 19 C 89 62 80 92 50 110 C 20 92 11 62 11 19 Z';

type Props = { className?: string; title?: string };

export const TeroLogo: React.FC<Props> = ({ className, title = 'TERO Security' }) => (
  <svg viewBox="0 0 100 115" fill="none" className={className} role="img" aria-label={title}>
    <path d={ESCUDO} fill="#0B1F3A" stroke="#3B7BFF" strokeWidth="6" strokeLinejoin="round" />
    <path d="M30 42 H70 M50 42 V84" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round" />
    <circle cx="30" cy="42" r="6" fill="#3B7BFF" />
    <circle cx="70" cy="42" r="6" fill="#3B7BFF" />
    <circle cx="50" cy="84" r="6" fill="#3B7BFF" />
  </svg>
);

// Golondrina: el dibujo de la golondrina robot, separado en capas (cuerpo, cabeza y ala) para poder moverlo.
// Sola: respira, da saltitos y parpadea. Al hacerle clic: baja el pico y abre el ala.
// Arrastrándola (mouse o dedo) se la gira: de costado sigue al puntero y al soltarla queda mirando
// para el lado más cercano; hacia arriba o abajo se inclina y vuelve sola.
// `quieta` la deja sin movimiento (para lugares muy chicos o donde distrae).
export const GolondrinaLogo: React.FC<Props & { quieta?: boolean }> = ({ className, title = 'Golondrina', quieta = false }) => {
  const [accion, setAccion] = React.useState(false);
  const reloj = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const giro = React.useRef<HTMLSpanElement>(null);
  // base: hacia dónde quedó mirando (múltiplos de 180°); arrastre: el gesto en curso
  const estado = React.useRef({ base: 0, x: 0, y: 0, activo: false, movio: false });
  React.useEffect(() => () => { if (reloj.current) clearTimeout(reloj.current); }, []);

  const pintar = (gy: number, gx: number, suave: boolean) => {
    const el = giro.current;
    if (!el) return;
    el.style.transition = suave ? 'transform 0.45s cubic-bezier(0.2, 0.8, 0.2, 1)' : 'none';
    el.style.transform = `rotateY(${gy}deg) rotateX(${gx}deg)`;
  };
  const actuar = () => {
    if (quieta || accion || estado.current.movio) return;
    setAccion(true);
    reloj.current = setTimeout(() => setAccion(false), 2400);
  };
  const empezar = (e: React.PointerEvent<HTMLSpanElement>) => {
    // Dentro de un botón o enlace no se arrastra: ahí el toque es para ese botón.
    if (quieta || (e.target as HTMLElement).closest('button, a')) return;
    estado.current = { ...estado.current, x: e.clientX, y: e.clientY, activo: true, movio: false };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const mover = (e: React.PointerEvent<HTMLSpanElement>) => {
    const s = estado.current;
    if (!s.activo) return;
    const dx = e.clientX - s.x;
    const dy = e.clientY - s.y;
    if (!s.movio && Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
    s.movio = true;
    pintar(s.base + dx * 1.1, Math.max(-35, Math.min(35, -dy * 0.5)), false);
  };
  const soltar = (e: React.PointerEvent<HTMLSpanElement>) => {
    const s = estado.current;
    if (!s.activo) return;
    s.activo = false;
    if (s.movio) {
      s.base = Math.round((s.base + (e.clientX - s.x) * 1.1) / 180) * 180;
      pintar(s.base, 0, true);
      // el clic que llega justo después del arrastre no cuenta como toque
      window.setTimeout(() => { estado.current.movio = false; }, 0);
    }
  };
  return (
    <span
      className={`golondrina ${quieta ? 'golondrina-quieta' : ''} ${accion ? 'golondrina-accion' : ''} ${className ?? ''}`}
      role="img"
      aria-label={title}
      title={quieta ? undefined : 'Tocala para que se mueva o arrastrala para girarla'}
      onClick={actuar}
      onPointerDown={empezar}
      onPointerMove={mover}
      onPointerUp={soltar}
      onPointerCancel={soltar}
    >
      <span className="golondrina-giro" ref={giro}>
        <span className="golondrina-ave">
          {/* eslint-disable @next/next/no-img-element */}
          <img src="/golondrina-cuerpo.webp" alt="" width={560} height={425} draggable={false} />
          <span className="golondrina-capa golondrina-ala"><img src="/golondrina-ala.webp" alt="" draggable={false} /></span>
          <span className="golondrina-capa golondrina-cabeza">
            <img src="/golondrina-cabeza.webp" alt="" draggable={false} />
            <i className="golondrina-parpado" aria-hidden="true" />
          </span>
          {/* eslint-enable @next/next/no-img-element */}
        </span>
      </span>
    </span>
  );
};
