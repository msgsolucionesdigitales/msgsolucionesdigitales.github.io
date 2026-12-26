'use client';

// Nosotros son dos secciones separadas, cada una con su entrada en el menú:
// «Nosotros» (quiénes somos) y «Cómo trabajamos». Sólo se ve una por vez.
import React, { useEffect, useState } from 'react';
import { AboutSection } from './AboutSection';
import { HowWeWorkSection } from './HowWeWorkSection';
import { EVENTO_DESTINO, ultimoDestino } from '../rutas';

type Vista = 'nosotros' | 'trabajo';
const vistaDe = (id: string): Vista | null =>
  id === 'como-trabajamos' || id.startsWith('paso-') ? 'trabajo' : id === 'sobre-nosotros' || id === 'nacimos-en-rosario' ? 'nosotros' : null;

export const VistaNosotros: React.FC = () => {
  const [vista, setVista] = useState<Vista>('nosotros');
  useEffect(() => {
    const inicial = vistaDe(window.location.hash.slice(1)) ?? vistaDe(ultimoDestino());
    if (inicial) setVista(inicial);
    const alIr = (e: Event) => {
      const v = vistaDe((e as CustomEvent<string>).detail);
      if (v) setVista(v);
    };
    window.addEventListener(EVENTO_DESTINO, alIr);
    return () => window.removeEventListener(EVENTO_DESTINO, alIr);
  }, []);
  return (
    <>
      <div className={vista === 'nosotros' ? '' : 'hidden'}><AboutSection /></div>
      <div className={vista === 'trabajo' ? '' : 'hidden'}><HowWeWorkSection compacta /></div>
    </>
  );
};
