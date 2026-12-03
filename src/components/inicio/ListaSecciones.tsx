// Menú de secciones móvil: en pantallas chicas se abre desde el botón de la cabecera.
import React, { useEffect, useState } from 'react';
import { Calculator, Code2, FolderOpen, Headphones, Home, Layers, Mail, Newspaper, Package, Users, X } from 'lucide-react';
import { abrirSoporte, navegar, useRuta, type Ruta } from '../../rutas';
import { TecnorosLogo } from '../TecnorosLogo';
import { COLORES_CONTRASTE } from '../../data/categorias';

interface Seccion {
  texto: string;
  ruta: Ruta;
  icono: React.ElementType;
}

export const SECCIONES: Seccion[] = [
  { texto: 'Inicio', ruta: '/', icono: Home },
  { texto: 'Servicios', ruta: '/servicios', icono: Layers },
  { texto: 'Productos y demos', ruta: '/productos', icono: Package },
  { texto: 'Proyectos', ruta: '/proyectos', icono: FolderOpen },
  { texto: 'Presupuesto', ruta: '/presupuesto', icono: Calculator },
  { texto: 'Quiénes somos', ruta: '/nosotros', icono: Users },
  { texto: 'Tecnologías', ruta: '/tecnologias', icono: Code2 },
  { texto: 'Blog', ruta: '/blog', icono: Newspaper },
  { texto: 'Contacto', ruta: '/contacto', icono: Mail },
];

export const EVENTO_SECCIONES = 'abrir-secciones';

const Items: React.FC<{ alElegir?: () => void }> = ({ alElegir }) => {
  const ruta = useRuta();
  return (
    <ul className="space-y-1">
      {SECCIONES.map((s, i) => {
        const activa = ruta === s.ruta;
        const Icono = s.icono;
        return (
          <li key={s.texto}>
            <button
              type="button"
              onClick={() => {
                navegar(s.ruta);
                alElegir?.();
              }}
              aria-current={activa ? 'page' : undefined}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left text-sm font-semibold transition-colors cursor-pointer ${
                activa
                  ? 'bg-cyan-500/15 text-white border border-cyan-500/50'
                  : 'text-slate-300 border border-transparent hover:bg-slate-800/70 hover:text-white'
              }`}
            >
              <Icono className="w-5 h-5 shrink-0" style={{ color: COLORES_CONTRASTE[i % 4] }} aria-hidden="true" />
              <span>{s.texto}</span>
            </button>
          </li>
        );
      })}
      <li className="pt-2 mt-2 border-t border-slate-800">
        <button
          type="button"
          onClick={() => {
            alElegir?.();
            abrirSoporte();
          }}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left text-sm font-semibold text-emerald-300 hover:bg-emerald-500/10 transition-colors cursor-pointer"
        >
          <Headphones className="w-5 h-5 shrink-0 text-emerald-400" aria-hidden="true" />
          <span>Soporte técnico</span>
        </button>
      </li>
    </ul>
  );
};

/** En compu: siempre a la vista, a la izquierda, con el logo arriba. */
export const ListaSecciones: React.FC = () => (
  <nav aria-label="Secciones" className="hidden lg:flex flex-col fixed z-40 left-0 top-0 bottom-0 w-60 border-r border-slate-800 bg-[#071426] px-3 py-5 overflow-y-auto">
    <a href="/" onClick={(e) => { e.preventDefault(); navegar('/'); }} className="flex items-center gap-2.5 px-2 pb-4 mb-3 border-b border-slate-800">
      <TecnorosLogo className="w-10 h-10 shrink-0" />
      <span className="flex flex-col leading-none">
        <span className="text-base font-extrabold tracking-tight text-white whitespace-nowrap">MSG <span className="text-cyan-400">Soluciones</span></span>
        <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-slate-400 mt-1">Digitales · Rosario</span>
      </span>
    </a>
    <Items />
    <button type="button" onClick={() => navegar('/presupuesto')} className="mt-auto w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-accion-400 hover:bg-accion-300 text-slate-950 text-sm font-extrabold cursor-pointer">
      Cotizar
    </button>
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
      <nav className="absolute left-0 top-0 bottom-0 w-72 max-w-[85vw] bg-[#081729] border-r border-slate-800 p-4 overflow-y-auto shadow-2xl">
        <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <TecnorosLogo className="w-8 h-8 shrink-0" />
            <span className="text-sm font-extrabold text-white">MSG Soluciones</span>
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
        <Items alElegir={() => setAbierta(false)} />
      </nav>
    </div>
  );
};
