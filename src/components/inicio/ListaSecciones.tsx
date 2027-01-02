'use client';

import { IconoSoporte } from '../IconosMarca';
// Menú de secciones móvil: en pantallas chicas se abre desde el botón de la cabecera.
import { COLABORAR_FORM } from '../../data/contact';
import React, { useEffect, useState } from 'react';
import { Boxes, Calculator, Code2, FolderOpen, Globe, Headphones, Home, Layers, Mail, Newspaper, Package, Users, X } from 'lucide-react';
import { abrirSoporte, irA, navegar, useRuta, type Ruta } from '../../rutas';
import { TecnorosLogo } from '../TecnorosLogo';

interface Seccion {
  texto: string;
  ruta: Ruta;
  icono: React.ElementType;
  /** Si es una parte de otra página (por ejemplo, los combos dentro de Presupuesto). */
  ancla?: string;
  /** Sólo en el menú del celular. */
  soloCelu?: boolean;
}

// Siete entradas: lo que hacemos a medida (Servicios), lo propio (Productos), los sistemas para adaptar, cuánto sale (Precios),
// quiénes somos y cómo escribirnos. La colaboración también está disponible debajo de Soporte técnico.
export const SECCIONES: Seccion[] = [
  { texto: 'Inicio', ruta: '/', icono: Home },
  { texto: 'Servicios', ruta: '/servicios', icono: Layers },
  { texto: 'Productos', ruta: '/productos', icono: Package },
  { texto: 'Sistemas', ruta: '/proyectos', icono: FolderOpen },
  { texto: 'Páginas web', ruta: '/paginas-web', icono: Globe },
  { texto: 'Combos', ruta: '/presupuesto', icono: Boxes, ancla: 'combos' },
  { texto: 'Precios', ruta: '/presupuesto', icono: Calculator, ancla: 'facturacion' },
  { texto: 'Nosotros', ruta: '/nosotros', icono: Users },
  { texto: 'Contacto', ruta: '/contacto', icono: Mail },
];

export const EVENTO_SECCIONES = 'abrir-secciones';

const Items: React.FC<{ alElegir?: () => void; conSoporte?: boolean; celu?: boolean }> = ({ alElegir, conSoporte = true, celu = false }) => {
  const SECCIONES_VISTAS = SECCIONES;
  const ruta = useRuta();
  // Combos vive dentro de la página de presupuesto: queda marcado cuando esa parte es la que se está viendo.
  const [anclaALaVista, setAnclaALaVista] = useState<string | null>(null);
  useEffect(() => {
    const anclas = SECCIONES_VISTAS.filter((x) => x.ancla && x.ruta === ruta).map((x) => x.ancla as string);
    if (!anclas.length) { setAnclaALaVista(null); return; }
    const mirar = () => {
      const vista = anclas.find((id) => {
        const r = document.getElementById(id)?.getBoundingClientRect();
        return !!r && r.top < window.innerHeight * 0.5 && r.bottom > window.innerHeight * 0.25;
      });
      setAnclaALaVista(vista ?? null);
    };
    mirar();
    const cada = window.setInterval(mirar, 400); // la página puede terminar de armarse después
    window.addEventListener('scroll', mirar, { passive: true });
    return () => { window.clearInterval(cada); window.removeEventListener('scroll', mirar); };
  }, [ruta, celu]);
  return (
    <ul className="space-y-1">
      {SECCIONES_VISTAS.map((s) => {
        const activa = ruta === s.ruta && (s.ancla ? (anclaALaVista ?? (ruta === '/presupuesto' ? 'combos' : null)) === s.ancla : !anclaALaVista);
        const Icono = s.icono;
        return (
          <li key={s.texto}>
            <button
              type="button"
              onClick={() => {
                if (s.ancla) irA(s.ancla, true);
                else navegar(s.ruta);
                alElegir?.();
              }}
              aria-current={activa ? 'page' : undefined}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left text-sm font-semibold transition-colors cursor-pointer ${
                activa
                  ? 'bg-cyan-500/15 text-white border border-cyan-500/50'
                  : 'text-slate-300 border border-transparent hover:bg-slate-800/70 hover:text-white'
              }`}
            >
              <Icono className={`w-5 h-5 shrink-0 ${activa ? 'text-cyan-400' : 'text-slate-400'}`} aria-hidden="true" />
              <span>{s.texto}</span>
            </button>
          </li>
        );
      })}
      {conSoporte && (<li className="pt-2 mt-2 border-t border-slate-800">
        <button
          type="button"
          onClick={() => {
            alElegir?.();
            abrirSoporte();
          }}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left text-sm font-semibold texto-verde hover:bg-white/5 transition-colors cursor-pointer"
        >
          <IconoSoporte className="w-5 h-5" />
          <span>Soporte técnico</span>
        </button>
      </li>)}
      {conSoporte && (
        <li>
          <a
            href={COLABORAR_FORM}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => alElegir?.()}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left text-sm font-semibold text-emerald-300 border border-transparent hover:bg-emerald-500/10 hover:text-emerald-200 transition-colors"
          >
            <Users className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span>Sumate a colaborar con nosotros</span>
          </a>
        </li>
      )}
    </ul>
  );
};

/** En compu: siempre a la vista, a la izquierda, debajo de la barra de arriba. */
export const ListaSecciones: React.FC = () => (
  <nav aria-label="Secciones" className="hidden lg:block fixed z-40 left-0 top-[74px] bottom-0 w-56 border-r border-slate-800 bg-[#071426] px-3 py-5 overflow-y-auto">
    <p className="px-3 mb-2 text-[11px] font-mono uppercase tracking-[0.16em] text-slate-500">Secciones</p>
    <Items conSoporte={false} />
  </nav>
);

/** En el celu y tablet: se abre desde el botón de la cabecera. */
export const SeccionesCelu: React.FC = () => {
  const [abierta, setAbierta] = useState(false);

  useEffect(() => {
    const abrir = () => setAbierta(true);
    window.addEventListener(EVENTO_SECCIONES, abrir);
    return () => window.removeEventListener(EVENTO_SECCIONES, abrir);
  }, []);

  useEffect(() => {
    if (!abierta) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setAbierta(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [abierta]);

  if (!abierta) return null;

  return (
    <div className="lg:hidden fixed inset-0 z-[80]" role="dialog" aria-label="Menú de navegación">
      <button type="button" aria-label="Cerrar menú" onClick={() => setAbierta(false)} className="absolute inset-0 bg-black/65 backdrop-blur-xs" />
      {/* Se abre desde la izquierda. */}
      <nav className="menu-celu absolute left-0 top-0 bottom-0 w-72 max-w-[85vw] bg-[#081729] border-r border-slate-800 p-4 overflow-y-auto shadow-2xl">
        <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <TecnorosLogo className="w-8 h-8 shrink-0" />
            <span className="text-sm font-extrabold text-white leading-tight">MSG Soluciones Digitales</span>
          </div>
          <button
            type="button"
            onClick={() => setAbierta(false)}
            aria-label="Cerrar"
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <Items celu alElegir={() => setAbierta(false)} />
      </nav>
    </div>
  );
};
