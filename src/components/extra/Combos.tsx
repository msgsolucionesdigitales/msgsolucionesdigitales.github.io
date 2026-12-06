import React from 'react';
import { Check, Sparkles, ArrowRight } from 'lucide-react';
import { COMBOS, ahorro } from '../../data/combos';
import { pesos } from '../../data/precios';
import { consultarPor } from '../../consulta';

// Combos de servicios con precio "desde" y cuánto ahorrás frente a contratarlos por separado.
export const Combos: React.FC<{ id?: string }> = ({ id = 'combos' }) => (
  <section id={id} className="scroll-mt-24 py-6 sm:py-8 border-t border-slate-800/50">
    <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
      <span className="text-xs sm:text-[11px] font-mono uppercase tracking-[0.18em] text-cyan-400">Combos</span>
      <h2 className="mt-1.5 text-xl sm:text-2xl font-extrabold text-white tracking-tight">Juntos te salen menos</h2>
      <p className="mt-2 text-base sm:text-lg text-slate-400 max-w-2xl"><span className="sm:hidden">Deslizá para ver los 4. </span>Elegí un combo. El precio final lo confirmamos en el diagnóstico inicial gratuito.</p>

      <ul className="mt-8 -mx-5 px-5 scroll-px-5 sm:mx-0 sm:px-0 sm:scroll-px-0 pt-3 grid grid-flow-col auto-cols-[62%] grid-rows-[repeat(5,auto)] sm:grid-flow-row sm:auto-cols-auto sm:grid-rows-none sm:grid-cols-2 lg:grid-cols-4 gap-x-3 gap-y-0 sm:gap-y-0 max-w-5xl overflow-x-auto sm:overflow-visible snap-x snap-mandatory no-scrollbar">
        {COMBOS.map((c) => (
          <li
            key={c.id}
            className={`relative snap-start grid grid-rows-subgrid row-span-5 gap-y-0 p-3 sm:mb-3 lg:mb-0 rounded-xl border ${
              c.destacado ? 'bg-gradient-to-b from-cyan-950/50 to-slate-950 border-cyan-400/70 ring-1 ring-cyan-400/30' : 'bg-slate-900/80 border-slate-800'
            }`}
          >
            {/* fila 1: etiqueta (vacía si el combo no es el recomendado) */}
            <div>
              {c.destacado && (
                <span className="inline-flex items-center gap-1 text-xs font-mono font-bold uppercase tracking-wider text-cyan-300 mb-2">
                  <Sparkles className="w-3.5 h-3.5" /> Recomendado para empezar
                </span>
              )}
            </div>
            {/* fila 2: nombre y para quién */}
            <div>
              <h3 className="text-sm font-extrabold text-white">{c.nombre}</h3>
              <p className="mt-0.5 text-xs text-slate-400">{c.para}</p>
            </div>
            {/* fila 3: el caso */}
            <p className="mt-2 text-[11px] text-cyan-100/90 leading-snug p-2 rounded-lg bg-slate-950/60 border border-slate-800">{c.siTe}</p>
            {/* fila 4: qué incluye (arranca a la misma altura en todos) */}
            <ul className="mt-3 space-y-1.5">
              {c.incluye.map((i) =>
                i === 'Diagnóstico inicial gratuito' ? (
                  <li key={i} className="flex items-center justify-center gap-1.5 mb-2 px-2 py-1.5 rounded-lg bg-amber-400/10 border border-amber-400/40 text-[11px] font-bold text-amber-300 text-center">
                    <Check className="w-4 h-4 text-amber-400 shrink-0" /> {i}
                  </li>
                ) : (
                  <li key={i} className="flex items-start gap-1.5 text-[11px] text-slate-200">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" /> {i}
                  </li>
                ),
              )}
            </ul>
            {/* fila 5: precio y botón */}
            <div className="flex flex-col">
            <div className="mt-3 mb-3 pt-3 border-t border-slate-800 tabular-nums">
              <span className="block text-xs text-slate-500 line-through">Por separado {pesos(c.separado)}</span>
              <span className="block text-xs text-slate-400 mt-0.5">Desde</span>
              <span className="block text-base font-black text-white">{pesos(c.desde)}</span>
              <span className="block mt-1 text-xs font-mono font-bold text-emerald-300">
                Ahorrás {ahorro(c)}% frente a servicios sueltos
              </span>
              {c.mensual && <span className="block mt-1.5 text-xs text-slate-400">{c.mensual}</span>}
            </div>
            <button
              type="button"
              onClick={() => consultarPor(`combo-${c.id}`)}
              className="mt-auto inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-cyan-400/10 border border-cyan-400/40 text-cyan-300 text-xs font-bold hover:bg-cyan-400/20 cursor-pointer transition-colors"
            >
              Quiero este combo <ArrowRight className="w-4 h-4" />
            </button>
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-xs text-slate-500">Precios en pesos argentinos, de referencia. El abono mensual de soporte es opcional.</p>
    </div>
  </section>
);
