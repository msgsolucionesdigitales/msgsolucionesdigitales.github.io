'use client';

// Detalles de Navidad: un gorro de Papá Noel para Marcio y para el logo de MSG.
// Se muestran solos del 1 de diciembre al 6 de enero y después desaparecen, sin tocar nada.
import React, { useEffect, useState } from 'react';

const esNavidad = (hoy: Date) => {
  const mes = hoy.getMonth() + 1;
  const dia = hoy.getDate();
  return mes === 12 || (mes === 1 && dia <= 6);
};

/** true durante las fiestas. Se calcula en el navegador (la página se genera una sola vez, sin fecha). */
export const useNavidad = () => {
  const [activa, setActiva] = useState(false);
  useEffect(() => setActiva(esNavidad(new Date())), []);
  return activa;
};

/** El gorro: rojo, con el borde y el pompón blancos. Se ubica con `className` y `style` sobre lo que adorna. */
export const GorroNavidad: React.FC<{ className?: string; style?: React.CSSProperties }> = ({ className = '', style }) => (
  <svg viewBox="0 0 100 86" className={`gorro-navidad pointer-events-none select-none ${className}`} style={style} aria-hidden="true">
    {/* cuerpo del gorro, con la punta caída hacia la derecha */}
    <path d="M14 62 C16 30 38 6 62 8 C78 10 88 24 90 44 C84 34 76 30 68 32 C76 42 80 54 80 64 Z" fill="#DC2626" stroke="#7F1D1D" strokeWidth="2.5" strokeLinejoin="round" />
    <path d="M30 40 C36 24 48 14 62 13" fill="none" stroke="#F87171" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
    {/* pompón */}
    <circle cx="90" cy="48" r="9" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2" />
    {/* borde de piel */}
    <rect x="6" y="58" width="82" height="20" rx="10" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2" />
  </svg>
);
