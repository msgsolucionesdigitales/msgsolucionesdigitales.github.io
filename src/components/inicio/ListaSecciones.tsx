// Menú de secciones: fijo a la izquierda en compu; en el celu se abre desde el botón de la cabecera.
// Un clic lleva a la sección.
import React, { useEffect, useState } from 'react';
import { Bot, Calculator, FolderOpen, Home, Layers, Mail, Newspaper, Package, Users, X } from 'lucide-react';
import { irA, navegar, useRuta, type Ruta } from '../../rutas';

interface Seccion {
  texto: string;
  ruta: Ruta;
  icono: React.ElementType;
  /** Partes de la página, como enlaces chicos debajo. */
  partes?: [string, string][];
}

export const SECCIONES: Seccion[] = [
  { texto: 'Inicio', ruta: '/', icono: Home },
  { texto: 'Quiénes somos', ruta: '/nosotros', icono: Users, partes: [['Qué hacemos', 'sobre-nosotros'], ['Cómo trabajamos', 'como-trabajamos']] },
  { texto: 'Servicios', ruta: '/servicios', icono: Layers },
  { texto: 'Productos', ruta: '/productos', icono: Package },
  { texto: 'Diseñá tu robot', ruta: '/robotica', icono: Bot },
  { texto: 'Proyectos', ruta: '/proyectos', icono: FolderOpen },
  { texto: 'Presupuesto', ruta: '/presupuesto', icono: Calculator },
  { texto: 'Blog', ruta: '/blog', icono: Newspaper },
  { texto: 'Contacto', ruta: '/contacto', icono: Mail },
];

export const EVENTO_SECCIONES = 'abrir-secciones';

const Items: React.FC<{ alElegir?: () => void }> = ({ alElegir }) => {
  const ruta = useRuta();
  return (
    <ul className="space-y-1">
      {SECCIONES.map((s) => {
        const activa = ruta === s.ruta;
        const Icono = s.icono;
        return (
          <li key={s.texto}>
            <button
              type="button"
              onClick={() => { navegar(s.ruta); alElegir?.(); }}
              aria-current={activa ? 'page' : undefined}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left text-sm font-semibold transition-colors cursor-pointer ${
                activa ? 'bg-cyan-500/15 text-white border border-cyan-500/50' : 'text-slate-300 border border-transparent hover:bg-slate-800/70 hover:text-white'
              }`}
            >
              <Icono className={`w-5 h-5 shrink-0 ${activa ? 'text-cyan-400' : 'text-slate-400'}`} aria-hidden="true" />
              {s.texto}
            </button>
            {s.partes && (
              <div className="ml-11 mt-0.5 mb-1 flex flex-col items-start gap-0.5 text-xs text-slate-400">
                {s.partes.map(([t, id]) => (
                  <button key={id} type="button" onClick={() => { irA(id, true, 'start'); alElegir?.(); }} className="hover:text-cyan-300 underline-offset-2 hover:underline cursor-pointer">
                    {t}
                  </button>
                ))}
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
};

/** Fija a la izquierda en compu. */
export const ListaSecciones: React.FC = () => (
  <nav aria-label="Secciones" className="hidden lg:block fixed z-40 left-[max(0px,calc((100vw-1300px)/2))] top-[72px] bottom-0 w-60 border-r border-slate-800/70 bg-[#06080D]/85 backdrop-blur px-3 py-5 overflow-y-auto">
    <p className="px-3 mb-2 text-[11px] font-mono uppercase tracking-[0.16em] text-slate-500">Secciones</p>
    <Items />
  </nav>
);

/** En el celu: se abre desde el botón de la cabecera. */
export const SeccionesCelu: React.FC = () => {
  const [abierta, setAbierta] = useState(false);
  useEffect(() => {
    const abrir = () => setAbierta(true);
    window.addEventListener(EVENTO_SECCIONES, abrir);
    return () => window.removeEventListener(EVENTO_SECCIONES, abrir);
  }, []);
  useEffect(() => {
    if (!abierta) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setAbierta(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [abierta]);
  if (!abierta) return null;
  return (
    <div className="lg:hidden fixed inset-0 z-[80]" role="dialog" aria-label="Secciones">
      <button type="button" aria-label="Cerrar secciones" onClick={() => setAbierta(false)} className="absolute inset-0 bg-black/60" />
      <nav className="absolute left-0 top-0 bottom-0 w-72 max-w-[85vw] bg-[#06080D] border-r border-slate-700 p-4 overflow-y-auto">
        <div className="flex items-center justify-between mb-3">
          <p className="text-sm font-bold text-white">Secciones</p>
          <button type="button" onClick={() => setAbierta(false)} aria-label="Cerrar" className="p-1.5 rounded-lg text-slate-400 hover:text-white cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>
        <Items alElegir={() => setAbierta(false)} />
      </nav>
    </div>
  );
};
