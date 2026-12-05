'use client';

import React from 'react';

// Logos de los productos propios: mismo escudo de MSG Soluciones Digitales y la inicial
// dibujada como circuito (T de TERO Security, G de Golondrina).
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

export const GolondrinaLogo: React.FC<Props> = ({ className, title = 'Golondrina Automatización' }) => (
  <svg viewBox="0 0 100 100" fill="none" className={className} role="img" aria-label={title}>
    <circle cx="50" cy="50" r="46" fill="#0B1F3A" stroke="#3B7BFF" strokeWidth="5" />
    {/* golondrina en vuelo: alas abiertas y cola en horquilla */}
    <path d="M12 38 C26 36 38 40 47 49 C52 40 62 30 84 26 C74 36 66 46 62 56 L80 78 L60 64 L56 84 L50 62 C40 52 26 44 12 38 Z" fill="#FFFFFF" />
    <circle cx="57" cy="45" r="2.6" fill="#0B1F3A" />
    <path d="M62 40 L72 39 L64 45 Z" fill="#FFC928" />
  </svg>
);
