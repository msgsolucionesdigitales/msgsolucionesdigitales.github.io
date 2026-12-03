import { MundoEquipo } from './MundoEquipo';
import React from 'react';
import { Users, MapPin, ExternalLink, ArrowRight } from 'lucide-react';

import { FOUNDERS } from '../data/equipo';
import { EquipoAreas } from './EquipoAreas';

// Se re-exportan para no cambiar los imports que ya existen.
export { FOUNDERS, AREAS_EQUIPO, equipoPorArea } from '../data/equipo';
export type { AreaEquipo, Founder } from '../data/equipo';

export const AboutSection: React.FC = () => {
  return (
    <section id="sobre-nosotros" className="py-5 sm:py-6 bg-transparent border-t border-slate-800/50 relative overflow-hidden">
      {/* Luces sutiles de fondo */}
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-violet-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Cabecera */}
        <div className="mb-4">
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-[11px] font-mono text-cyan-400 mb-1.5">
            <Users className="w-3.5 h-3.5" />
            <span><span className="text-slate-200">Equipo · MSG Soluciones Digitales</span></span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Quiénes somos y qué hacemos
          </h1>
        </div>

        {/* Tarjeta Principal: Historia / Presentación */}
        <div className="relative p-5 sm:p-8 rounded-2xl bg-gradient-to-br from-slate-900/90 via-slate-900/70 to-slate-950 border border-slate-800 shadow-2xl backdrop-blur-sm mb-6 overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-2xl pointer-events-none" />
          
          <div className="flex items-center gap-2 text-xs font-mono text-slate-400 mb-4">
            <MapPin className="w-4 h-4 text-cyan-400" />
            <span>Rosario, Argentina · trabajo remoto</span>
          </div>

          <p id="nacimos-en-rosario" className="scroll-mt-28 text-base sm:text-lg text-slate-200 leading-relaxed font-normal">
            Soy <strong className="text-white">María Sofía Genta</strong>, fundadora de MSG Soluciones Digitales, <strong className="text-white">Técnica Superior en Análisis Funcional de Sistemas Informáticos</strong> y <strong className="text-white">QA manual</strong>, y estudiante de la carrera de QA. Trabajo junto a un <strong className="text-white">equipo formado por profesionales</strong> de desarrollo, UX/UI, automatización y ciberseguridad. Desde Rosario relevamos cómo trabaja cada negocio, definimos qué tiene que hacer el sistema y lo probamos antes de entregarlo, para que resuelva problemas reales y funcione desde el primer día.
          </p>

          {/* Quién está detrás */}
          <div className="mt-6 pt-6 border-t border-slate-800/80">
            <EquipoAreas />
          <div className="mt-6"><MundoEquipo /></div>
          </div>
        </div>

      </div>
    </section>
  );
};
