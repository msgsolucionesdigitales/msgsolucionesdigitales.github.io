'use client';

import { useEffect } from 'react';
import { irA, navegar, type Ruta } from '../../rutas';

// Cambia la dirección corta por la real (sin sumar un paso al "atrás") y baja a la sección.
export const IrAlAtajo: React.FC<{ ruta: Ruta; seccion: string; href: string }> = ({ ruta, seccion, href }) => {
  useEffect(() => {
    // Soporte técnico no es una sección: abre el e-mail al área de soporte.
    if (seccion === 'soporte') {
      navegar(ruta, '', true);
      irA('soporte');
      return;
    }
    navegar(ruta, seccion, true);
  }, [ruta, seccion]);

  return (
    <div className="min-h-[70vh] flex items-center justify-center" role="status" aria-live="polite">
      <a href={href} className="text-cyan-300 underline underline-offset-4">Ir a la página</a>
    </div>
  );
};
