'use client';

import React from 'react';
import { Check, Sparkles, ArrowRight, MessageCircle } from 'lucide-react';
import { COMBOS, ahorro } from '../../data/combos';
import { pesos } from '../../data/precios';
import { whatsappLink } from '../../data/contact';

// Combos de servicios con precio "desde" y cuánto ahorrás frente a contratarlos por separado.
export const Combos: React.FC<{ id?: string; titulo?: 'h1' | 'h2' }> = ({ id = 'combos', titulo: Titulo = 'h2' }) => (
  <section id={id} className="colores-originales scroll-mt-24 py-2 sm:py-8 lg:pt-2 lg:pb-1 border-t border-slate-800/50">
    <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
      {/* En la compu el encabezado va en un solo renglón, para que los cuatro combos entren enteros en la pantalla. */}
      <div className="lg:flex lg:items-baseline lg:gap-x-4 lg:flex-wrap">
        <span className="text-xs sm:text-[11px] font-mono uppercase tracking-[0.18em] text-cyan-400 hidden">Combos</span>
        <Titulo className="mt-1.5 lg:mt-0 text-xl sm:text-2xl lg:text-xl font-extrabold text-white tracking-tight"><span>Combos: </span>Juntos te salen menos</Titulo>
        <p className="mt-1 sm:mt-2 lg:mt-0 text-sm sm:text-lg lg:text-sm text-slate-400 max-w-2xl lg:max-w-none">Elegí un combo. <span className="sm:hidden">Deslizá de costado para ver los cuatro. </span><span className="max-sm:hidden">El precio final lo confirmamos en el diagnóstico inicial gratuito.</span></p>
      </div>

      <ul className="mt-3 sm:mt-6 lg:mt-1 pt-3 max-sm:flex max-sm:overflow-x-auto max-sm:snap-x max-sm:snap-mandatory max-sm:-mx-5 max-sm:px-5 max-sm:pb-2 no-scrollbar sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-x-3 gap-y-5 max-w-5xl lg:max-w-none">
        {COMBOS.map((c) => (
          <li
            key={c.id}
            className={`relative flex flex-col p-4 lg:p-3 rounded-xl border max-sm:shrink-0 max-sm:w-[84%] max-sm:snap-center ${
              c.destacado ? 'combo-recomendado bg-gradient-to-b from-cyan-950/50 to-slate-950 border-cyan-400/70 ring-1 ring-cyan-400/30' : 'bg-slate-900/80 border-slate-800'
            }`}
          >
            {/* La etiqueta va montada sobre el borde: no ocupa un renglón en las demás tarjetas. */}
            {c.destacado && (
              <span className="absolute -top-2.5 left-3 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-cyan-400 text-slate-950 text-[10px] font-mono font-bold uppercase tracking-wider">
                <Sparkles className="w-3 h-3" /> Recomendado para empezar
              </span>
            )}
            <h3 className="text-base font-extrabold text-white">{c.nombre}</h3>
            <p className="max-sm:hidden mt-1 lg:mt-0.5 text-xs lg:text-[11px] text-slate-400 leading-snug">{c.para}</p>
            <ul className="mt-2 sm:mt-3 lg:mt-2 space-y-1 sm:space-y-1.5 lg:space-y-1">
              {c.incluye.map((i) =>
                i === 'Diagnóstico inicial gratuito' ? (
                  <li key={i} className="flex items-start gap-1.5 text-[11px] font-bold text-amber-300">
                    <Check className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" /> {i}
                  </li>
                ) : (
                  <li key={i} className="flex items-start gap-1.5 text-[11px] text-slate-200">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" /> {i}
                  </li>
                ),
              )}
            </ul>
            {/* fila 5: precio y botón */}
            <div className="mt-auto flex flex-col">
            <div className="mt-3 mb-3 pt-3 lg:mt-2 lg:mb-2 lg:pt-2 border-t border-slate-800 tabular-nums">
              <span className="block text-xs text-slate-500 line-through">Por separado {pesos(c.separado)}</span>
              <span className="block lg:inline text-xs text-slate-400 mt-0.5">Desde </span>
              <span className="block lg:inline text-base font-black text-white">{pesos(c.desde)}</span>
              <span className="block mt-1 lg:mt-0 text-xs font-mono font-bold text-emerald-300">
                Ahorrás {ahorro(c)}% frente a servicios sueltos
              </span>
              {c.mensual && <span className="block mt-1.5 text-xs text-slate-400">{c.mensual}</span>}
            </div>
            {/* Directo a WhatsApp, con el mensaje ya escrito. */}
            <a
              href={whatsappLink(`Hola MSG Soluciones Digitales, quiero el combo «${c.nombre}» (${c.incluye.filter((i) => i !== 'Diagnóstico inicial gratuito').join(', ')}). Quisiera que me confirmen si está disponible. Mi negocio es: `)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-auto inline-flex items-center justify-center gap-2 px-3 py-2 lg:py-1.5 rounded-xl boton-verde text-xs font-bold cursor-pointer transition-colors"
            >
              <MessageCircle className="w-4 h-4" /> Quiero este combo
            </a>
            </div>
          </li>
        ))}
      </ul>
      <p className="max-sm:hidden mt-2 sm:mt-4 lg:mt-1.5 text-[11px] sm:text-xs lg:text-[11px] text-slate-500">Precios en pesos argentinos, de referencia. El abono mensual de soporte es opcional.</p>
    </div>
  </section>
);
