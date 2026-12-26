'use client';

import { COLABORAR_FORM } from '../data/contact';
import React from 'react';
import { BotonesRedes } from './Redes';
import { SECCIONES } from './inicio/ListaSecciones';
import { irAVista, navegar } from '../rutas';

// En la compu (pantallas anchas) el pie queda fijo abajo, siempre a la vista, con todas las opciones del menú.
// En el celular va debajo de cada página y muestra sólo las redes, los derechos y «Hecho en Rosario».
export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#071426]/90 xl:bg-[#071426] backdrop-blur-sm border-t border-slate-800 text-slate-400 text-xs pt-6 pb-28 sm:pt-8 sm:pb-10 xl:fixed xl:bottom-0 xl:inset-x-0 xl:z-40 xl:py-1.5">
      <div className="max-w-7xl xl:max-w-none mx-auto px-4 sm:px-6 lg:px-8 xl:px-6">

        {/* Todas las opciones del menú, sólo en la compu */}
        <nav aria-label="Opciones del sitio" className="hidden xl:flex items-center justify-center gap-x-4 text-[12px] text-slate-300">
          {SECCIONES.map((s) => (
            <button
              key={s.texto}
              type="button"
              onClick={() => (s.ancla ? irAVista(s.ruta, s.ancla) : navegar(s.ruta))}
              className="py-0.5 hover:text-white transition-colors cursor-pointer whitespace-nowrap"
            >
              {s.texto}
            </button>
          ))}
          <button type="button" onClick={() => navegar('/blog')} className="py-0.5 hover:text-white transition-colors cursor-pointer whitespace-nowrap">Blog</button>
          <a href={COLABORAR_FORM} target="_blank" rel="noopener noreferrer" className="py-0.5 text-amber-300 hover:text-amber-200 transition-colors whitespace-nowrap font-semibold">
            Sumate a colaborar
          </a>
        </nav>

        <div className="xl:flex xl:flex-row-reverse xl:items-center xl:justify-center xl:gap-5">
          {/* Redes de MSG Soluciones Digitales */}
          <div className="flex flex-col items-center gap-3 sm:gap-4 xl:flex-row xl:gap-2">
            <span className="text-xs sm:text-[11px] font-mono uppercase tracking-[0.2em] text-slate-400 xl:hidden">Seguinos</span>
            <BotonesRedes className="xl:[&>a]:w-7 xl:[&>a]:h-7 xl:[&_svg]:w-3.5 xl:[&_svg]:h-3.5 xl:gap-1.5" />
          </div>

          {/* Créditos */}
          <div className="mt-5 pt-4 sm:mt-8 sm:pt-6 xl:mt-0 xl:pt-0 border-t xl:border-t-0 border-slate-800/70 flex flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-3 text-center font-mono text-xs xl:text-[11px] text-slate-500">
            {/* En el celular: el nombre centrado y, abajo, «Todos los derechos reservados». */}
            <span className="max-sm:flex max-sm:flex-col max-sm:items-center">
              <span>© {new Date().getFullYear()} MSG<span className="text-cyan-400"> Soluciones Digitales</span></span>
              <span><span className="max-sm:hidden"> · </span>Todos los derechos reservados</span>
            </span>
            <span className="hidden sm:inline text-slate-700" aria-hidden="true">·</span>
            <span className="inline-flex items-center justify-center gap-2.5 max-sm:mt-2 max-sm:text-left">
              {/* El Monumento Nacional a la Bandera sobre el río Paraná */}
              <svg viewBox="0 0 40 24" className="w-9 h-5 xl:w-7 xl:h-4 shrink-0 text-white" aria-hidden="true" fill="none">
                <path d="M19 2h2l1.2 13H17.8L19 2Z" fill="currentColor" />
                <path d="M12 15h16v2H12zM23 12h9v3h-9z" fill="currentColor" />
                <path d="M2 21c3-2 6-2 9 0s6 2 9 0 6-2 9 0 6 2 9 0" stroke="#3B7BFF" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <span>Hecho en Rosario, Santa Fe,<br className="sm:hidden" /> a orillas del río Paraná</span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
