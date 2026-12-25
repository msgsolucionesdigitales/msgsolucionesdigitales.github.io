'use client';

import React from 'react';
import { Check, Sparkles, ArrowRight, MessageCircle } from 'lucide-react';
import { COMBOS, ahorro } from '../../data/combos';
import { pesos } from '../../data/precios';
import { whatsappLink } from '../../data/contact';

// Combos de servicios con precio "desde" y cuánto ahorrás frente a contratarlos por separado.
export const Combos: React.FC<{ id?: string; titulo?: 'h1' | 'h2' }> = ({ id = 'combos', titulo: Titulo = 'h2' }) => (
  <section id={id} className="scroll-mt-20 py-4 sm:py-5 border-t border-slate-800/50">
    <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <Titulo className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">Combos: juntos te salen menos</Titulo>
        <p className="hidden sm:block text-sm text-slate-400">El precio final lo confirmamos en el diagnóstico inicial gratuito.</p>
      </div>

      <ul className="mt-4 pt-2 grid grid-cols-2 lg:grid-cols-4 gap-x-2 sm:gap-x-3 gap-y-4 max-w-5xl">
        {COMBOS.map((c) => (
          <li
            key={c.id}
            className={`relative flex flex-col p-2.5 sm:p-3.5 rounded-xl border ${
              c.destacado ? 'bg-gradient-to-b from-cyan-950/50 to-slate-950 border-cyan-400/70 ring-1 ring-cyan-400/30' : 'bg-slate-900/80 border-slate-800'
            }`}
          >
            {/* La etiqueta va montada sobre el borde: no ocupa un renglón en las demás tarjetas. */}
            {c.destacado && (
              <span className="absolute -top-2.5 left-3 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-cyan-400 text-slate-950 text-[10px] font-mono font-bold uppercase tracking-wider">
                <Sparkles className="w-3 h-3" /> Recomendado<span className="max-sm:hidden"> para empezar</span>
              </span>
            )}
            <h3 className="text-sm sm:text-base font-extrabold text-white leading-tight">{c.nombre}</h3>
            <p className="hidden sm:block mt-1 text-xs text-slate-400 leading-snug">{c.para}</p>
            <ul className="mt-2 space-y-1">
              {c.incluye.map((i, n) =>
                i === 'Diagnóstico inicial gratuito' ? (
                  <li key={i} className="flex items-start gap-1 text-[10.5px] sm:text-[11px] leading-tight font-bold text-amber-300">
                    <Check className="w-3.5 h-3.5 text-amber-400 shrink-0" /> {i}
                  </li>
                ) : (
                  <li key={i} className={`${n >= 3 ? 'max-sm:hidden ' : ''}flex items-start gap-1 text-[10.5px] sm:text-[11px] leading-tight text-slate-200`}>
                    <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" /> {i}
                  </li>
                ),
              )}
              {c.incluye.length > 3 && <li className="sm:hidden pl-[18px] text-[10.5px] font-semibold text-cyan-300">+ {c.incluye.length - 3} más</li>}
            </ul>
            {/* fila 5: precio y botón */}
            <div className="mt-auto flex flex-col">
            <div className="mt-2.5 mb-2 pt-2 border-t border-slate-800 tabular-nums">
              <span className="block text-[11px] text-slate-400">Desde <b className="text-base sm:text-lg font-black text-white">{pesos(c.desde)}</b></span>
              <span className="block text-[10.5px] sm:text-[11px] leading-tight text-slate-400">
                <span className="line-through">{pesos(c.separado)}</span> · <b className="text-emerald-300">ahorrás {ahorro(c)}%</b>
              </span>
              {c.mensual && <span className="hidden sm:block mt-0.5 text-[10.5px] leading-tight text-slate-400">{c.mensual}</span>}
            </div>
            {/* Directo a WhatsApp, con el mensaje ya escrito. */}
            <a
              href={whatsappLink(`Hola MSG Soluciones Digitales, quiero el combo «${c.nombre}» (${c.incluye.filter((i) => i !== 'Diagnóstico inicial gratuito').join(', ')}). Quisiera que me confirmen si está disponible. Mi negocio es: `)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-auto inline-flex items-center justify-center gap-1.5 px-2 py-2 rounded-xl bg-emerald-500 text-slate-950 text-xs font-bold hover:bg-emerald-400 cursor-pointer transition-colors"
            >
              <MessageCircle className="w-4 h-4 shrink-0" /> <span>Quiero <span className="max-[420px]:hidden">este </span>combo</span>
            </a>
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-2 text-[11px] text-slate-500">Precios en pesos argentinos, de referencia. El abono mensual de soporte es opcional.</p>
    </div>
  </section>
);
