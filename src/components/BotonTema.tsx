'use client';

// Botón para elegir entre tema claro y oscuro. La elección queda guardada en el navegador
// (localStorage «msg-tema») y se aplica en <html data-tema="…"> antes de dibujar la página (ver layout.tsx).
import React, { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';

type Tema = 'claro' | 'oscuro';
const leerTema = (): Tema => (document.documentElement.dataset.tema === 'claro' ? 'claro' : 'oscuro');

export const BotonTema: React.FC<{ conTexto?: boolean; className?: string }> = ({ conTexto = false, className = '' }) => {
  const [tema, setTema] = useState<Tema>('oscuro');
  useEffect(() => {
    setTema(leerTema());
    // si se cambia desde otro botón de la página, este también se entera
    const obs = new MutationObserver(() => setTema(leerTema()));
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-tema'] });
    return () => obs.disconnect();
  }, []);
  const cambiar = () => {
    const nuevo: Tema = leerTema() === 'claro' ? 'oscuro' : 'claro';
    document.documentElement.dataset.tema = nuevo;
    try { localStorage.setItem('msg-tema', nuevo); } catch { /* sin almacenamiento: vale por esta visita */ }
    setTema(nuevo);
  };
  const aOtro = tema === 'claro' ? 'Tema oscuro' : 'Tema claro';
  const Icono = tema === 'claro' ? Moon : Sun;
  return (
    <button type="button" onClick={cambiar} aria-label={`Cambiar a ${aOtro.toLowerCase()}`} title={`Cambiar a ${aOtro.toLowerCase()}`} className={className}>
      <Icono className="w-4 h-4 shrink-0" aria-hidden="true" />
      {conTexto && <span>{aOtro}</span>}
    </button>
  );
};
