'use client';

import React from 'react';
import { GorroNavidad, useNavidad } from './Navidad';

interface TecnorosLogoProps {
  className?: string;
  size?: number;
  /** Se conserva por compatibilidad: el logo de MSG no lo usa. */
  circuitColor?: string;
}

// Globo del logo oficial de MSG Soluciones Digitales (recortado de la imagen original, sin redibujar).
// En las fiestas lleva un gorro de Papá Noel apoyado en la esquina de arriba.
export const TecnorosLogo: React.FC<TecnorosLogoProps> = ({ className = 'w-10 h-10', size }) => {
  const navidad = useNavidad();
  return (
    <span className="relative inline-flex shrink-0">
      <img src="/msg-icono.png" alt="MSG Soluciones Digitales" decoding="async" className={`${className} object-contain`} style={size ? { width: size, height: size } : undefined} />
      {navidad && <GorroNavidad className="absolute w-[68%]" style={{ left: '-20%', top: '-34%', transform: 'rotate(-18deg)' }} />}
    </span>
  );
};

// Logo oficial completo: el globo con «SOLUCIONES DIGITALES» debajo.
export const LogoMSG: React.FC<{ className?: string }> = ({ className = 'h-14 w-auto' }) => {
  const navidad = useNavidad();
  return (
    <span className="relative inline-flex shrink-0">
      <img src="/msg-logo.png" alt="MSG Soluciones Digitales" decoding="async" className={`${className} object-contain`} />
      {navidad && <GorroNavidad className="absolute w-[46%]" style={{ left: '-12%', top: '-22%', transform: 'rotate(-18deg)' }} />}
    </span>
  );
};

export default TecnorosLogo;
