'use client';

import React from 'react';
import { BotonesRedes } from './Redes';

// En la compu (pantallas anchas) el pie queda fijo abajo, siempre a la vista, con los derechos, «Hecho en Rosario» y las redes.
// En el celular va debajo de cada página y muestra sólo las redes, los derechos y «Hecho en Rosario».
export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#071426]/90 xl:bg-[#071426] backdrop-blur-sm border-t border-slate-800 text-slate-400 text-xs pt-6 pb-28 sm:pt-8 sm:pb-10 xl:fixed xl:bottom-0 xl:inset-x-0 xl:z-40 xl:pt-3 xl:pb-2.5">
      <div className="max-w-7xl xl:max-w-none mx-auto px-4 sm:px-6 lg:px-8 xl:px-6">

        <div className="xl:flex xl:flex-col-reverse xl:items-center xl:gap-2.5">
          {/* Redes de MSG Soluciones Digitales */}
          <div className="flex flex-col items-center gap-3 sm:gap-4 xl:flex-row xl:gap-2">
            <span className="text-xs sm:text-[11px] font-mono uppercase tracking-[0.2em] text-slate-400 xl:hidden">Seguinos</span>
            <BotonesRedes className="xl:[&>a]:w-9 xl:[&>a]:h-9 xl:[&_svg]:w-4 xl:[&_svg]:h-4 xl:gap-4" />
          </div>

          {/* Créditos */}
          <div className="mt-5 pt-4 sm:mt-8 sm:pt-6 xl:mt-0 xl:pt-0 border-t xl:border-t-0 border-slate-800/70 flex flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-3 text-center font-mono text-xs text-slate-500">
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
