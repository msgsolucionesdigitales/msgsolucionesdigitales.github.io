import React from 'react';

// Fondo de toda la web: el azul marino del logo de MSG, liso (sin luces ni degradados).
export const FondoColor: React.FC = () => (
  <div aria-hidden="true" className="fixed inset-0 -z-10 pointer-events-none" style={{ backgroundColor: '#0B1F3A' }} />
);
