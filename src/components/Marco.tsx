'use client';

// Lo que se ve en todas las páginas: fondo, menú, pie, Marcio y las ventanas que se abren encima.
// Antes vivía en App.tsx junto con el router casero; ahora cada página es una ruta de Next.
import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { FondoColor } from './FondoColor';
import { Navbar } from './Navbar';
import { ListaSecciones, SeccionesCelu } from './inicio/ListaSecciones';
import { Footer } from './Footer';
import { Asistente } from './Asistente';
import { VentanaServicio } from '../asistentes/VentanaServicio';
import { Arrepentimiento } from './Arrepentimiento';
import { PanelContacto } from './PanelContacto';
import { FormularioRobotica } from './FormularioRobotica';
import { useAparecer } from './inicio/useAparecer';
import { EfectosScroll } from './EfectosScroll';
import { AdornosNavidad } from './Navidad';
import { avisarCambioDeRuta, registrarRouter, useRuta } from '../rutas';
import { activarIASiCorresponde } from '../asistente/proveedorGemini';

activarIASiCorresponde();

export const Marco: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const ruta = useRuta();
  const router = useRouter();

  useEffect(() => registrarRouter(router), [router]);
  useEffect(() => {
    avisarCambioDeRuta();
  }, [ruta]);
  useAparecer(ruta);

  return (
    <div className="relative min-h-screen text-slate-100 flex flex-col selection:bg-cyan-500/20 selection:text-cyan-300">
      <FondoColor />
      <EfectosScroll ruta={ruta} />
      <AdornosNavidad />
      <Navbar />
      <ListaSecciones />
      <SeccionesCelu />

      <main className="flex-1 w-full lg:pl-56">
        {/* El inicio arranca con el hero pegado arriba; las demás páginas dejan lugar al header fijo. */}
        {ruta === '/' ? children : <div key={ruta} className="pt-20 sm:pt-[84px] pb-6">{children}</div>}
      </main>

      {/* En la compu, el pie completo en todas las páginas. En el celular, sólo las redes y los derechos (ver Footer). */}
      <div className="lg:pl-56"><Footer /></div>

      {/* Marcio: el chat de ayuda */}
      <Asistente />
      {/* Ventana con la info de un servicio (se abre al elegirlo) */}
      <VentanaServicio />
      {/* Botón de arrepentimiento / baja (se abre con #arrepentimiento o #baja) */}
      <Arrepentimiento />
      <PanelContacto />
      <FormularioRobotica />
    </div>
  );
};
