'use client';

import React, { useEffect } from 'react';

/** Lleva a otra dirección del sitio (para direcciones viejas que cambiaron de lugar). */
export const Redirigir: React.FC<{ a: string }> = ({ a }) => {
  useEffect(() => { window.location.replace(a); }, [a]);
  return (
    <div className="py-16 text-center">
      <p className="text-slate-300">Esta sección ahora está en Productos.</p>
      <a href={a} className="mt-3 inline-block text-cyan-300 underline underline-offset-4">Ir a Productos</a>
    </div>
  );
};
