'use client';

import React from 'react';

// Fondo institucional de MSG Soluciones Digitales: azul marino profundo con sutil viñeta y retícula técnica.
export const FondoColor: React.FC = () => (
  <div
    aria-hidden="true"
    className="fixed inset-0 -z-10 pointer-events-none"
    style={{
      backgroundColor: 'light-dark(#F4F7FB, #0B1F3A)',
      backgroundImage:
        'radial-gradient(ellipse 80% 50% at 50% -10%, rgba(59, 123, 255, 0.13), transparent 65%), radial-gradient(ellipse 60% 40% at 85% 90%, rgba(52, 211, 153, 0.10), transparent 60%)',
    }}
  >
    <div className="absolute inset-0 bg-grid-pattern opacity-60" />
  </div>
);
