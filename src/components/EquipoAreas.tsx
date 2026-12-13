'use client';

import React from 'react';
import { Linkedin } from 'lucide-react';
import { FOUNDERS } from '../data/equipo';

// Quién está detrás de MSG Soluciones Digitales. Se usa igual en el inicio y en Quiénes somos.
export const EquipoAreas: React.FC = () => (
  <ul className="grid grid-cols-1 gap-3 max-w-2xl">
    {FOUNDERS.map((f) => {
      const contenido = (
        <>
          <span className="blanco-fijo w-12 h-12 rounded-full bg-gradient-to-br from-cyan-600 to-violet-600 flex items-center justify-center text-sm font-extrabold tracking-wide text-white shrink-0 shadow-sm" style={{ color: '#FFFFFF', backgroundImage: 'linear-gradient(135deg, #2563EB, #7C3AED)' }}>
            {f.name.split(' ').map((p) => p[0]).slice(0, 2).join('')}
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-lg font-bold text-white leading-tight group-hover:text-cyan-200">{f.name}</span>
            {f.role && <span className="block text-sm text-slate-300 leading-snug mt-0.5">{f.role}</span>}
            <span className="block text-sm text-slate-400 leading-snug">{f.badge}</span>
          </span>
        </>
      );
      const clases = 'flex items-center gap-3 p-4 rounded-xl bg-slate-950/60 border border-slate-800 transition-colors group';
      return (
        <li key={f.name}>
          <div className={clases}>{contenido}</div>
        </li>
      );
    })}
  </ul>
);
