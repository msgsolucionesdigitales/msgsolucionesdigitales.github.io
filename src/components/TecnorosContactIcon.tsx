'use client';

import React from 'react';

interface TecnorosContactIconProps {
  className?: string;
  size?: number;
}

// Ícono de contacto: el logo de MSG Soluciones Digitales.
export const TecnorosContactIcon: React.FC<TecnorosContactIconProps> = ({ className = 'w-12 h-12', size }) => (
  <img src="/msg-icono.png" alt="" aria-hidden="true" decoding="async" className={`${className} object-contain rounded-lg`} style={size ? { width: size, height: size } : undefined} />
);
