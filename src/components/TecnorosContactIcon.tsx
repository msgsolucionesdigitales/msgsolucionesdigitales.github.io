import React from 'react';

interface TecnorosContactIconProps {
  className?: string;
  size?: number;
}

// Ícono de contacto: el logo de MSG Soluciones Digitales.
export const TecnorosContactIcon: React.FC<TecnorosContactIconProps> = ({ className = 'w-12 h-12', size }) => (
  <svg viewBox="0 0 100 115" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={size ? { width: size, height: size } : undefined} aria-label="MSG Soluciones Digitales">
    <path d="M26 14H74A18 18 0 0 1 92 32V64A18 18 0 0 1 74 82H45L24 101V82A18 18 0 0 1 8 64V32A18 18 0 0 1 26 14Z" fill="#3B7BFF"/><path d="M18 39L27 48L18 57" fill="none" stroke="#FFFFFF" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round"/><text x="33" y="57.5" fontFamily="Arial, Helvetica, sans-serif" fontWeight="800" fontSize="25" fill="#FFFFFF" textLength="52" lengthAdjust="spacingAndGlyphs">MSG</text>
  </svg>
);
