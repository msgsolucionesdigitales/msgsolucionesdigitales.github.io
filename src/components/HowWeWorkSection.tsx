'use client';

import React, { useState } from 'react';
import { consultarPor } from '../consulta';
import { PlegableMovil } from './PlegableMovil';
import {
  ClipboardList,
  Layers,
  UserCheck,
  Code2,
  Rocket,
  TrendingUp,
  ArrowRight,
  ShieldCheck,
  Workflow,
  Briefcase,
  Laptop,
} from 'lucide-react';

interface Step {
  number: string;
  title: string;
  shortDesc: string;
  details: string;
  icon: React.ElementType;
  badge: string;
  badgeColor: string;
}

const STEPS: Step[] = [
  {
    number: '01',
    title: 'Análisis de Requerimientos',
    shortDesc: 'Diagnóstico a fondo del negocio',
    details: 'Entendemos cómo trabajás y qué necesitás antes de escribir una línea de código.',
    icon: ClipboardList,
    badge: 'Diagnóstico',
    badgeColor: 'text-cyan-300',
  },
  {
    number: '02',
    title: 'Prototipo de la Solución',
    shortDesc: 'Modelado y diseño funcional',
    details: 'Te mostramos cómo va a funcionar la solución antes de programarla por completo.',
    icon: Layers,
    badge: 'Prototipado',
    badgeColor: 'text-sky-300',
  },
  {
    number: '03',
    title: 'Evaluación con el Cliente',
    shortDesc: 'Revisión y alineación mutua',
    details: 'Lo revisamos juntos y seguimos adelante únicamente cuando estás de acuerdo.',
    icon: UserCheck,
    badge: 'Validación',
    badgeColor: 'text-amber-300',
  },
  {
    number: '04',
    title: 'Desarrollo & Testing Continuo',
    shortDesc: 'Desarrollo con QA continuo',
    details: 'Lo programamos por entregas cortas y lo probamos en cada etapa.',
    icon: Code2,
    badge: 'QA Continuo',
    badgeColor: 'text-violet-300',
  },
  {
    number: '05',
    title: 'Implementación & Puesta en Producción',
    shortDesc: 'Lanzamiento en vivo',
    details: 'Lo dejamos funcionando en tu entorno y capacitamos a tu equipo para usarlo.',
    icon: Rocket,
    badge: 'Producción',
    badgeColor: 'text-emerald-300',
  },
  {
    number: '06',
    title: 'Soporte Continuo & Mejora Evolutiva',
    shortDesc: 'Acompañamiento y evolución',
    details: 'Te acompañamos después del lanzamiento y mejoramos el sistema junto a tu negocio.',
    icon: TrendingUp,
    badge: 'Soporte Continuo',
    badgeColor: 'text-cyan-300',
  },
];

export const HowWeWorkSection: React.FC<{ id?: string; compacta?: boolean }> = ({ id = 'como-trabajamos', compacta = false }) => {
  // compacta: en su propia sección (no en el inicio) y en la compu, todo entra en una pantalla.
  const k = (extra: string) => (compacta ? ` ${extra}` : '');
  const [highlightedStep, setHighlightedStep] = useState<string | null>(null);

  const scrollToStep = (stepNumber: string) => {
    const el = document.getElementById(`paso-${stepNumber}`);
    setHighlightedStep(stepNumber);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    window.setTimeout(() => setHighlightedStep((prev) => (prev === stepNumber ? null : prev)), 2500);
  };

  return (
    <section id={id} className={`py-12 sm:py-16 bg-transparent border-t border-slate-800 relative overflow-hidden scroll-mt-20${k('xl:py-2')}`}>
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10">

        {/* Cabecera */}
        <div className={`max-w-3xl mb-8${k('xl:max-w-none xl:mb-2 xl:flex xl:items-baseline xl:gap-4')}`}>
          <div className={`flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-cyan-400 mb-2${k('xl:hidden')}`}>
            <Workflow className="w-3.5 h-3.5" />
            <span>Nuestra Metodología</span>
          </div>
          <h2 className={`text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-tight${k('xl:text-xl xl:shrink-0')}`}>
            Cómo trabajamos: del problema a la solución en producción
          </h2>
          <p className={`mt-2 text-sm sm:text-base text-slate-300 leading-relaxed${k('xl:mt-0 xl:text-xs')}`}>
            Seis etapas claras y auditables. Vos aprobás cada paso antes de avanzar al siguiente.
          </p>
        </div>

        {/* Riel interactivo de metodología */}
        <div className={`mb-10 p-5 sm:p-8 rounded-2xl bg-slate-900/75 border border-slate-800 shadow-xl relative overflow-hidden${k('xl:mb-2.5 xl:px-5 xl:py-2.5')}`}>
          <div className={`flex items-center justify-between gap-4 mb-6${k('xl:mb-1.5')}`}>
            <span className="text-xs font-mono uppercase tracking-widest text-cyan-300 font-semibold">
              Tocá una fase para ir al detalle
            </span>
          </div>

          {/* Versión Desktop: 6 nodos limpios sobre riel horizontal */}
          <div className="hidden lg:grid grid-cols-6 gap-0 relative pt-2">
            <div className="absolute top-[28px] left-[8.333%] right-[8.333%] h-0.5 -translate-y-1/2 bg-slate-800 z-0 pointer-events-none">
              <div className="w-full h-full bg-gradient-to-r from-cyan-400/70 via-sky-400/70 to-emerald-400/70" />
            </div>
            {/* El maletín y la compu van pasando de etapa en etapa */}
            <div className="absolute top-[28px] z-10 pointer-events-none animate-work-travel flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#081729] border border-amber-300/90 shadow-[0_0_14px_rgba(251,191,36,0.45)]">
              <Briefcase className="w-4 h-4 text-amber-300 fill-amber-400/30 stroke-[2] shrink-0" />
              <span className="w-1 h-1 rounded-full bg-sky-400 shrink-0" />
              <Laptop className="w-4 h-4 text-sky-300 fill-sky-400/30 stroke-[2] shrink-0" />
            </div>

            {STEPS.map((node) => {
              const NodeIcon = node.icon;
              const active = highlightedStep === node.number;
              return (
                <button
                  key={node.number}
                  type="button"
                  onClick={() => scrollToStep(node.number)}
                  className="flex flex-col items-center relative group cursor-pointer focus:outline-none px-2"
                  title={`Ver detalle de la fase ${node.number}: ${node.title}`}
                >
                  <div
                    className={`w-11 h-11 rounded-xl border flex items-center justify-center transition-all duration-200 relative z-10 ${
                      active
                        ? 'bg-cyan-400 border-cyan-300 text-slate-950 scale-110 shadow-lg shadow-cyan-500/25'
                        : 'bg-[#081729] border-cyan-500/40 text-cyan-400 group-hover:border-cyan-300 group-hover:text-cyan-200'
                    }`}
                  >
                    <NodeIcon className="w-5 h-5" />
                  </div>

                  <div className="text-center mt-3 max-w-full">
                    <div className="text-xs font-mono text-cyan-400/80 tabular-nums">{node.number}</div>
                    <div className="text-xs font-bold text-white group-hover:text-cyan-300 transition-colors mt-0.5 leading-tight">
                      {node.badge}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Versión Mobile / Tablet */}
          <div className="grid lg:hidden grid-cols-1 sm:grid-cols-2 gap-2">
            {STEPS.map((node) => {
              const NodeIcon = node.icon;
              return (
                <button
                  key={node.number}
                  type="button"
                  onClick={() => scrollToStep(node.number)}
                  className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-slate-950/70 hover:bg-slate-800 border border-slate-800 hover:border-cyan-500/40 min-w-0 cursor-pointer transition-colors text-left"
                >
                  <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shrink-0">
                    <NodeIcon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 text-left">
                    <div className="text-sm font-bold text-white leading-snug">{node.number}. {node.badge}</div>
                    <div className="text-xs text-slate-400 leading-snug">{node.shortDesc}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Grilla de los 6 Pasos */}
        <PlegableMovil titulo="Ver cada paso en detalle" resumen="Qué hacemos y qué recibís en cada etapa">
          <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5${k('xl:grid-cols-6 xl:gap-2')}`}>
            {STEPS.map((step) => {
              const Icon = step.icon;
              const isHighlighted = highlightedStep === step.number;
              return (
                <div
                  id={`paso-${step.number}`}
                  key={step.number}
                  className={`p-6 sm:p-7${k('xl:p-3')} rounded-2xl bg-slate-900/80 border transition-all duration-300 group flex flex-col justify-between ${
                    isHighlighted
                      ? 'border-cyan-400 ring-2 ring-cyan-400/50 shadow-2xl shadow-cyan-500/20'
                      : 'border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div>
                    <div className={`flex items-center justify-between gap-3 mb-5${k('xl:mb-2 xl:gap-1')}`}>
                      <div className="flex items-center gap-3">
                        <span className={`text-2xl font-black font-mono tabular-nums text-slate-500 group-hover:text-cyan-400 transition-colors${k('xl:text-base')}`}>
                          {step.number}
                        </span>
                        <span className={`text-xs font-mono uppercase tracking-wider font-semibold ${step.badgeColor}${k('xl:text-[10px] xl:tracking-normal')}`}>
                          {step.badge}
                        </span>
                      </div>

                      <div className={`w-10 h-10${k('xl:w-7 xl:h-7 xl:[&>svg]:w-3.5 xl:[&>svg]:h-3.5 xl:shrink-0')} rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center text-cyan-400 group-hover:border-cyan-500/40 transition-colors`}>
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>

                    <h3 className={`text-lg sm:text-xl font-bold text-white group-hover:text-cyan-300 transition-colors mb-1.5${k('xl:text-[13px] xl:leading-snug xl:mb-1')}`}>
                      {step.title}
                    </h3>

                    <p className={`text-xs font-mono text-slate-400 mb-3${k('xl:text-[10px] xl:mb-1.5')}`}>
                      {step.shortDesc}
                    </p>

                    <p className={`text-sm text-slate-300 leading-relaxed${k('xl:text-[11px] xl:leading-snug')}`}>
                      {step.details}
                    </p>
                  </div>

                  <div className={`mt-5 pt-3 border-t border-slate-800/80 flex items-center justify-end text-xs font-mono text-slate-500 tabular-nums${k('xl:mt-2 xl:pt-1.5 xl:text-[10px]')}`}>
                    Fase {step.number}/06
                  </div>
                </div>
              );
            })}
          </div>
        </PlegableMovil>

        {/* Banner Resumen */}
        <div className={`mt-10 p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-slate-900/90 via-slate-900/75 to-cyan-950/35 border border-slate-800 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6${k('xl:mt-2.5 xl:px-4 xl:py-2')}`}>
          <div className="space-y-1 max-w-3xl">
            <h4 className={`text-lg sm:text-xl font-bold text-white flex items-center gap-2${k('xl:text-sm')}`}>
              <ShieldCheck className="w-5 h-5 text-cyan-400 shrink-0" />
              <span>Garantía de Satisfacción, Soporte Continuo y Transparencia</span>
            </h4>
            <p className={`text-sm text-slate-300 leading-relaxed${k('xl:text-xs')}`}>
              No avanzamos sin tu aprobación, y te acompañamos después de entregar.
            </p>
          </div>

          <button
            type="button"
            onClick={() => consultarPor('proyecto-nuevo')}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 xl:py-2 xl:text-xs rounded-xl bg-gradient-to-r from-cyan-400 to-cyan-300 text-slate-950 font-bold text-sm shadow-lg shadow-cyan-500/20 transition-all whitespace-nowrap cursor-pointer shrink-0 group"
          >
            <span>Iniciar proyecto con nosotros</span>
            <ArrowRight className="w-4 h-4 text-slate-950 shrink-0 transition-transform" />
          </button>
        </div>

      </div>
    </section>
  );
};
