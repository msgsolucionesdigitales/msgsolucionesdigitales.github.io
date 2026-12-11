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
// Sola: respira, da saltitos y parpadea. Al hacerle clic: baja el pico, abre el ala y gira sobre sí misma.
// `quieta` la deja sin movimiento (para lugares muy chicos o donde distrae).
export const GolondrinaLogo: React.FC<Props & { quieta?: boolean }> = ({ className, title = 'Golondrina', quieta = false }) => {
  const [accion, setAccion] = React.useState(false);
  const reloj = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  React.useEffect(() => () => { if (reloj.current) clearTimeout(reloj.current); }, []);
  const actuar = () => {
    if (quieta || accion) return;
    setAccion(true);
    reloj.current = setTimeout(() => setAccion(false), 3400);
  };
  return (
    <span
      className={`golondrina ${quieta ? 'golondrina-quieta' : ''} ${accion ? 'golondrina-accion' : ''} ${className ?? ''}`}
      role="img"
      aria-label={title}
      onClick={actuar}
    >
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
  );
};
