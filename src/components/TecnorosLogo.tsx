'use client';

import React from 'react';

interface TecnorosLogoProps {
  className?: string;
  size?: number;
  /** Se conserva por compatibilidad: el logo de MSG no lo usa. */
  circuitColor?: string;
}

// Globo del logo oficial de MSG Soluciones Digitales (recortado de la imagen original, sin redibujar).
export const TecnorosLogo: React.FC<TecnorosLogoProps> = ({ className = 'w-10 h-10', size }) => (
  <img src="/msg-icono.png" alt="MSG Soluciones Digitales" decoding="async" className={`${className} object-contain`} style={size ? { width: size, height: size } : undefined} />
);

// Logo oficial completo: el globo con «SOLUCIONES DIGITALES» debajo.
export const LogoMSG: React.FC<{ className?: string }> = ({ className = 'h-14 w-auto' }) => (
  <img src="/msg-logo.png" alt="MSG Soluciones Digitales" decoding="async" className={`${className} object-contain`} />
);

export default TecnorosLogo;
