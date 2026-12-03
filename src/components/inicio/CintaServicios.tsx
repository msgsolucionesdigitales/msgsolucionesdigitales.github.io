// Cinta que pasa sola con todos los servicios: cada uno se puede tocar para ir a verlo.
import React from 'react';
import { SERVICES } from '../ServicesSection';
import { CATEGORIAS } from '../../data/categorias';
import { irA } from '../../rutas';

export const CintaServicios: React.FC = () => {
  const fila = (oculta: boolean) => (
    <ul className="flex shrink-0 items-center gap-3 pr-3" aria-hidden={oculta || undefined}>
      {SERVICES.map((s) => {
        const color = CATEGORIAS[s.categoria].hex;
        const Icono = s.icon;
        return (
          <li key={s.id}>
            <button
              type="button"
              tabIndex={oculta ? -1 : 0}
              onClick={() => irA(`servicio-${s.id}`, true)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border bg-[#071426] text-sm font-semibold text-white whitespace-nowrap cursor-pointer hover:-translate-y-0.5 transition-transform"
              style={{ borderColor: `${color}80` }}
            >
              <Icono className="w-4 h-4" style={{ color }} />
              {s.title}
            </button>
          </li>
        );
      })}
    </ul>
  );
  return (
    <div className="cinta overflow-hidden border-y border-slate-800 py-3" aria-label="Nuestros servicios">
      <div className="cinta-pasa flex w-max">
        {fila(false)}
        {fila(true)}
      </div>
    </div>
  );
};
