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
          <span className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-500/30 to-violet-500/30 border border-slate-700 flex items-center justify-center text-sm font-bold text-white shrink-0">
            {f.name.split(' ').map((p) => p[0]).slice(0, 2).join('')}
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-lg font-bold text-white leading-tight group-hover:text-cyan-200">{f.name}</span>
            <span className="block text-sm text-slate-300 leading-snug mt-0.5">{f.role}</span>
            <span className="block text-sm text-slate-400 leading-snug">{f.badge}</span>
          </span>
          {f.linkedin && <Linkedin className="w-5 h-5 text-[#3B7BFF] shrink-0 self-center mx-1" />}
        </>
      );
      const clases = 'flex items-center gap-3 p-4 rounded-xl bg-slate-950/60 border border-slate-800 transition-colors group';
      return (
        <li key={f.name}>
          {f.linkedin ? (
            <a href={f.linkedin} target="_blank" rel="noopener noreferrer" title={`LinkedIn de ${f.name}`} className={`${clases} hover:border-[#0A66C2]/60`}>{contenido}</a>
          ) : (
            <div className={clases}>{contenido}</div>
          )}
        </li>
      );
    })}
  </ul>
);
