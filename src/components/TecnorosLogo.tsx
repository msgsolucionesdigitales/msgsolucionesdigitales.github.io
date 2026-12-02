import React from 'react';

interface TecnorosLogoProps {
  className?: string;
  size?: number;
  /** Se conserva por compatibilidad: el logo de MSG no lo usa. */
  circuitColor?: string;
}

// Logo de MSG Soluciones Digitales: globo de mensaje azul con «>MSG».
export const TecnorosLogo: React.FC<TecnorosLogoProps> = ({ className = 'w-10 h-10', size }) => (
  <svg viewBox="0 0 100 115" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={size ? { width: size, height: size } : undefined} aria-label="Logo MSG Soluciones Digitales">
    <path d="M26 14H74A18 18 0 0 1 92 32V64A18 18 0 0 1 74 82H45L24 101V82A18 18 0 0 1 8 64V32A18 18 0 0 1 26 14Z" fill="#3B7BFF"/><path d="M18 39L27 48L18 57" fill="none" stroke="#FFFFFF" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round"/><text x="33" y="57.5" fontFamily="Arial, Helvetica, sans-serif" fontWeight="800" fontSize="25" fill="#FFFFFF" textLength="52" lengthAdjust="spacingAndGlyphs">MSG</text>
  </svg>
);

export default TecnorosLogo;
