'use client';

import React from 'react';
import { GorroNavidad, useNavidad } from './Navidad';

// Marcio, el asistente de MSG Soluciones Digitales: el dibujo del robot, separado en capas
// (cuerpo, cabeza, antena, los dos brazos y las dos piernas) para que se mueva. Ladea la cabeza,
// mueve la antena, separa apenas los brazos y patea hacia adelante. No sube ni baja. Los movimientos están en index.css (.marcio-*)
// y se apagan con "reducir movimiento". `saludando` se conserva por compatibilidad: ya no cambia nada.
export const Marcianito: React.FC<{ className?: string; saludando?: boolean }> = ({ className }) => {
  const navidad = useNavidad();
  return (
  <span className={`marcio ${className ?? ''}`} role="img" aria-label="Marcio, asistente de MSG Soluciones Digitales">
    <span className="marcio-cuerpo">
      {/* eslint-disable @next/next/no-img-element */}
      <span className="marcio-capa marcio-pierna-izq"><img src="/marcio-pierna-izq.webp?v=3" alt="" draggable={false} /></span>
      <span className="marcio-capa marcio-pierna-der"><img src="/marcio-pierna-der.webp?v=3" alt="" draggable={false} /></span>
      <span className="marcio-capa marcio-brazo-izq"><img src="/marcio-brazo-izq.webp?v=3" alt="" draggable={false} /></span>
      <span className="marcio-capa marcio-brazo-der"><img src="/marcio-brazo-der.webp?v=3" alt="" draggable={false} /></span>
      <img className="marcio-base" src="/marcio-cuerpo.webp?v=3" alt="" width={500} height={602} draggable={false} />
      <span className="marcio-capa marcio-cabeza">
        <span className="marcio-capa marcio-antena"><img src="/marcio-antena.webp?v=3" alt="" draggable={false} /></span>
        <img src="/marcio-cabeza.webp?v=3" alt="" draggable={false} />
        {/* En las fiestas, un gorro de Papá Noel sobre la cabeza (se mueve con ella) */}
        {navidad && <GorroNavidad className="absolute" style={{ left: '30%', top: '-4.5%', width: '27%', height: 'auto', transform: 'rotate(-14deg)' }} />}
      </span>
      {/* eslint-enable @next/next/no-img-element */}
    </span>
  </span>
  );
};
