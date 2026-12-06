import React from 'react';
import { Users, Globe2 } from 'lucide-react';
import { RAZONES } from './inicio/Inicio';
import { COLORES_CONTRASTE } from '../data/categorias';
import { SERVICES } from './ServicesSection';

import { FOUNDERS } from '../data/equipo';
import { EquipoAreas } from './EquipoAreas';

// Se re-exportan para no cambiar los imports que ya existen.
export { FOUNDERS, AREAS_EQUIPO, equipoPorArea } from '../data/equipo';
export type { AreaEquipo, Founder } from '../data/equipo';

// Métricas: únicamente números que cualquiera puede verificar recorriendo el sitio.
// (Las de negocio —clientes, proyectos entregados, años— se agregan cuando estén los datos reales.)
const METRICAS: { numero: string; dato: string; detalle: string }[] = [
  { numero: '32', dato: 'personas en el equipo', detalle: 'Trabajando en remoto desde toda LATAM.' },
  { numero: String(SERVICES.length), dato: 'servicios', detalle: 'De automatización a identidad de marca.' },
  { numero: '3', dato: 'productos propios', detalle: 'Golondrina Automatización, Golondrina Personal y CHAJÁ.' },
  { numero: '5', dato: 'sistemas en demo', detalle: 'Para ver funcionando antes de decidir.' },
  { numero: '7°', dato: 'en la Challenge JAR 2026', detalle: 'XIII Jornadas Argentinas de Robótica, Rosario.' },
  { numero: '$0', dato: 'el diagnóstico inicial', detalle: 'Primero entendemos tu problema. Sin costo.' },
];

export const AboutSection: React.FC = () => {
  return (
    <section id="sobre-nosotros" className="py-6 sm:py-8 bg-transparent border-t border-slate-800/50 relative overflow-hidden">
      {/* Luces sutiles de fondo */}
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-violet-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        {/* Cabecera */}
        <div className="mb-5">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-cyan-400 mb-2">
            <Users className="w-3.5 h-3.5 shrink-0" />
            <span>Equipo · MSG Soluciones Digitales</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Quiénes somos y qué hacemos
          </h1>
        </div>

        {/* Tarjeta Principal: Historia / Presentación */}
        <div className="relative p-5 sm:p-8 rounded-2xl bg-gradient-to-br from-slate-900/90 via-slate-900/70 to-slate-950 border border-slate-800 shadow-2xl backdrop-blur-sm mb-6 overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-2xl pointer-events-none" />
          
          <div className="flex items-center gap-2 text-xs font-mono text-slate-400 mb-4">
            <Globe2 className="w-4 h-4 text-cyan-400" />
            <span>Equipo remoto · toda LATAM</span>
          </div>

          <p id="nacimos-en-rosario" className="scroll-mt-28 text-base sm:text-lg text-slate-200 leading-relaxed font-normal">
            Somos un <strong className="text-white">equipo remoto de 32 personas de toda LATAM</strong> que coopera en conjunto: ingenieros y distintos profesionales de desarrollo, testing, ux/ui y ciberseguridad, entre otros. MSG Soluciones Digitales fue <strong className="text-white">fundada por María Sofía Genta</strong>, Técnica Superior en Análisis Funcional de Sistemas Informáticos, QA manual y estudiante de la carrera de QA Manager. Relevamos cómo trabaja cada negocio, definimos qué tiene que hacer el sistema y lo probamos antes de entregarlo, para que resuelva problemas reales y funcione desde el primer día.
          </p>

          {/* Quién está detrás */}
          <div className="mt-6 pt-6 border-t border-slate-800/80">
            <EquipoAreas />
          </div>
        </div>

        {/* En números: solo datos que se pueden comprobar en este mismo sitio */}
        <div id="en-numeros" className="scroll-mt-28 mb-6">
          <p className="text-xs font-mono uppercase tracking-[0.18em] text-amber-300 mb-3">En números</p>
          <ul className="grid grid-cols-2 lg:grid-cols-3 gap-3">
            {METRICAS.map((m, i) => (
              <li key={m.dato} className="p-4 sm:p-5 rounded-2xl bg-slate-900/75 border border-slate-800 border-t-2" style={{ borderTopColor: COLORES_CONTRASTE[i % 4] }}>
                <span className="block text-3xl sm:text-4xl font-extrabold tracking-tight tabular-nums" style={{ color: COLORES_CONTRASTE[i % 4] }}>{m.numero}</span>
                <span className="block mt-1 text-sm sm:text-base font-bold text-white leading-snug">{m.dato}</span>
                <span className="block mt-0.5 text-xs sm:text-sm text-slate-400 leading-snug">{m.detalle}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Por qué elegirnos: nuestro diferencial */}
        <div id="por-que-elegirnos" className="scroll-mt-28">
          <p className="text-xs font-mono uppercase tracking-[0.18em] text-amber-300 mb-1">Por qué elegirnos</p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">Nuestro diferencial</h2>
          <p className="mt-2 mb-5 text-base text-slate-300 max-w-3xl leading-relaxed">
            Nacimos del análisis funcional y del testing: antes de escribir una línea de código entendemos el problema, y antes de entregar probamos que funcione. Eso es lo que nos distingue.
          </p>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {RAZONES.map(({ icon: Icono, titulo, linea }, i) => {
              const color = i === 0 ? '#FBBF24' : COLORES_CONTRASTE[i % 4];
              return (
                <li key={titulo} className="flex sm:flex-col items-start gap-3 p-4 rounded-2xl bg-slate-900/75 border border-slate-800">
                  <span className="w-10 h-10 rounded-xl border flex items-center justify-center shrink-0" style={{ color, borderColor: `${color}66`, background: `${color}1f` }}>
                    <Icono className="w-5 h-5" />
                  </span>
                  <span>
                    <span className="block text-[15px] font-bold text-white leading-snug">{titulo}</span>
                    <span className="block mt-0.5 text-sm text-slate-400 leading-snug">{linea}</span>
                  </span>
                </li>
              );
            })}
          </ul>
        </div>

      </div>
    </section>
  );
};
