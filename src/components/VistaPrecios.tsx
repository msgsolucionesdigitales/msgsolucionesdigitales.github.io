'use client';

// Página de Precios. En la compu se ven los combos y, más abajo, el presupuestador.
// En el celular son dos vistas separadas (Combos y Precios): nunca se ve un pedazo de una debajo de la otra.
import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { BillingModule } from './billing/BillingModule';
import { Combos } from './extra/Combos';
import { EVENTO_DESTINO, ultimoDestino } from '../rutas';

type Vista = 'combos' | 'precios';
const DE_PRECIOS = ['facturacion', 'pasos-presupuesto', 'ticket-presupuesto'];
const vistaDe = (id: string): Vista | null => (id === 'combos' ? 'combos' : DE_PRECIOS.includes(id) ? 'precios' : null);

export const VistaPrecios: React.FC = () => {
  const [vista, setVista] = useState<Vista>('combos');
  useEffect(() => {
    const inicial = vistaDe(window.location.hash.slice(1)) ?? vistaDe(ultimoDestino());
    if (inicial) setVista(inicial);
    const alIr = (e: Event) => {
      const v = vistaDe((e as CustomEvent<string>).detail);
      if (v) setVista(v);
    };
    window.addEventListener(EVENTO_DESTINO, alIr);
    return () => window.removeEventListener(EVENTO_DESTINO, alIr);
  }, []);
  const cambiar = (v: Vista) => {
    setVista(v);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };
  return (
    <>
      <div className={vista === 'combos' ? '' : 'max-lg:hidden'}>
        <Combos titulo="h1" />
        <div className="lg:hidden px-5 pb-8">
          <button type="button" onClick={() => cambiar('precios')} className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-slate-600 text-sm font-bold text-white cursor-pointer">
            Armar mi presupuesto <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
      <div className={vista === 'precios' ? '' : 'max-lg:hidden'}>
        <div className="lg:hidden px-4 pt-3">
          <button type="button" onClick={() => cambiar('combos')} className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 cursor-pointer">
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" /> Ver los combos
          </button>
        </div>
        <BillingModule />
      </div>
    </>
  );
};
