'use client';

import React from 'react';

// Marcio, el asistente de MSG Soluciones Digitales: el dibujo del robot, separado en capas
// (cuerpo, cabeza con la antena y los dos brazos) para que se mueva. Rebota un poco, ladea la cabeza,
// parpadea, guiña un ojo y saluda levantando el brazo. Los movimientos están en index.css (.marcio-*).
// `saludando` levanta y mueve el brazo; las animaciones se apagan con "reducir movimiento".
export const Marcianito: React.FC<{ className?: string; saludando?: boolean }> = ({ className, saludando = true }) => (
  <span className={`marcio ${saludando ? 'marcio-saluda' : ''} ${className ?? ''}`} role="img" aria-label="Marcio, asistente de MSG Soluciones Digitales">
    <span className="marcio-cuerpo">
      {/* eslint-disable @next/next/no-img-element */}
      <span className="marcio-capa marcio-brazo-izq"><img src="/marcio-brazo-izq.webp" alt="" draggable={false} /></span>
      <span className="marcio-capa marcio-brazo-der"><img src="/marcio-brazo-der.webp" alt="" draggable={false} /></span>
      <img className="marcio-base" src="/marcio-cuerpo.webp" alt="" width={500} height={602} draggable={false} />
      <span className="marcio-capa marcio-cabeza">
        <img src="/marcio-cabeza.webp" alt="" draggable={false} />
        <i className="marcio-ojo marcio-ojo-izq" aria-hidden="true" />
        <i className="marcio-ojo marcio-ojo-der" aria-hidden="true" />
      </span>
      {/* eslint-enable @next/next/no-img-element */}
    </span>
  </span>
);
