'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { 
  Calculator, 
  Check, 
  Mail, 
  MessageCircle, 
  ShieldCheck, 
  Sparkles, 
  Workflow, 
  Wrench, 
  Bot, 
  Palette, 
  Cpu, 
  HardDrive, 
  Layers, 
  Info,
  DollarSign,
  X,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { textoPrecio, 
  DISPOSITIVOS_HARDWARE, 
  SERVICIOS_SOFTWARE, 
  ABONOS, 
  OPCION_FILAMENTO_HARDWARE, 
  PUESTA_EN_MARCHA_GOLONDRINA,
  CLAVE_SUMAR_PRESUPUESTO,
  pesos, 
  dolares,
  Precio 
} from '../../data/precios';
import { whatsappLink } from '../../data/contact';

// Presupuestador: separa con total claridad la compra de DISPOSITIVOS FÍSICOS (Hardware pago único),
// DESARROLLO DE SOFTWARE y los ABONOS MENSUALES (servicios recurrentes opcionales de nube y soporte).
const PASOS = ['Equipos', 'Servicios', 'Abonos', 'Resumen'];
// Colores de carcasa para elegir. «Otro» deja elegir cualquiera; la disponibilidad se confirma en el diagnóstico.
const COLORES_CARCASA = [
  { nombre: 'Rojo', hex: '#DC2626' }, { nombre: 'Naranja', hex: '#F97316' }, { nombre: 'Amarillo', hex: '#FACC15' }, { nombre: 'Verde', hex: '#16A34A' },
  { nombre: 'Celeste', hex: '#38BDF8' }, { nombre: 'Azul', hex: '#1D4ED8' }, { nombre: 'Violeta', hex: '#7C3AED' }, { nombre: 'Blanco', hex: '#F8FAFC' }, { nombre: 'Gris', hex: '#6B7280' },
];

export const BillingModule: React.FC = () => {
  const [paso, setPaso] = useState(0);
  // El resumen es la cuarta solapa. Para quitar algo se toca su cruz y se confirma en un cartel.
  const [aQuitar, setAQuitar] = useState<{ nombre: string; quitar: () => void } | null>(null);
  useEffect(() => {
    if (!aQuitar) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setAQuitar(null); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [aQuitar]);
  // Al cambiar de paso, la pantalla vuelve al comienzo del paso (si no, al acortarse la página se terminaba en los combos).
  const primerPaso = React.useRef(true);
  React.useEffect(() => {
    if (primerPaso.current) { primerPaso.current = false; return; }
    document.getElementById('facturacion')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [paso]);
  const [hardwareElegidos, setHardwareElegidos] = useState<string[]>([]);
  const [softwareElegidos, setSoftwareElegidos] = useState<string[]>([]);
  const [abonosElegidos, setAbonosElegidos] = useState<string[]>([]);
  const [filamentoPersonalizado, setFilamentoPersonalizado] = useState(false);
  const [vozAbierta, setVozAbierta] = useState(false);
  // Color elegido para la carcasa (solo si se marca «con el color de mi marca»).
  const [colorCarcasa, setColorCarcasa] = useState(COLORES_CARCASA[0]);
  const [cantidadChaja, setCantidadChaja] = useState(1);
  const [cantidadVoz, setCantidadVoz] = useState(0);
  const [planVoz, setPlanVoz] = useState<'esencial' | 'profesional' | 'industrial'>('profesional');
  // Precios en pesos 
  const planesVoz = { esencial: { ars: 35_000, alertas: 500 }, profesional: { ars: 60_000, alertas: 2000 }, industrial: { ars: 95_000, alertas: 5000 } };
  const chajaSeleccionado = hardwareElegidos.includes('dispositivo-chaja');
  const precioVoz = planesVoz[planVoz];
  const vozMensual = cantidadVoz * precioVoz.ars;

  // Cada vez que sumás algo, un aviso confirma qué se sumó.
  const [aviso, setAviso] = useState<string | null>(null);
  const avisar = (texto: string) => {
    setAviso(texto);
    window.clearTimeout((avisar as unknown as { t?: number }).t);
    (avisar as unknown as { t?: number }).t = window.setTimeout(() => setAviso(null), 2600);
  };

  // Toggle selection
  const alternarHardware = (id: string) => {
    const nombre = DISPOSITIVOS_HARDWARE.find((h) => h.id === id)?.servicio.replace(/ \(.*\)$/, '') ?? 'el equipo';
    avisar(hardwareElegidos.includes(id) ? `Quitaste ${nombre}` : `✓ Sumaste ${nombre} al presupuesto`);
    setHardwareElegidos((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      // Si se deselecciona todo el hardware, se resetea la opción de filamento
      if (next.length === 0) setFilamentoPersonalizado(false);
      if (id === 'dispositivo-chaja' && !next.includes(id)) setCantidadVoz(0);
      return next;
    });
  };

  const alternarSoftware = (id: string) => {
    const nombre = SERVICIOS_SOFTWARE.find((x) => x.id === id)?.servicio ?? 'el servicio';
    avisar(softwareElegidos.includes(id) ? `Quitaste ${nombre}` : `✓ Sumaste ${nombre} al presupuesto`);
    setSoftwareElegidos((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const alternarAbono = (id: string) => {
    const nombre = ABONOS.find((x) => x.id === id)?.nombre.split(' •')[0].split(' (')[0] ?? 'el abono';
    avisar(abonosElegidos.includes(id) ? `Quitaste el abono de ${nombre}` : `✓ Sumaste el abono de ${nombre}`);
    setAbonosElegidos((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const nombreEquipo = (t: string) => t.replace(' (Hardware Appliance)', '').replace(' (Hardware Riel DIN)', '');
  const seleccionHardware = DISPOSITIVOS_HARDWARE.filter((h) => hardwareElegidos.includes(h.id));
  const seleccionSoftware = SERVICIOS_SOFTWARE.filter((s) => softwareElegidos.includes(s.id));
  const seleccionAbonos = ABONOS.filter((a) => abonosElegidos.includes(a.id));

  const tieneHardware = seleccionHardware.length > 0;
  const aplicarFilamento = tieneHardware && filamentoPersonalizado;

  // Totales
  const totalUsdHardware = seleccionHardware.reduce((acc, h) => acc + (h.precioUsd ?? 0) * (h.id === 'dispositivo-chaja' ? cantidadChaja : 1), 0);
  const totalArsHardware = seleccionHardware.reduce((acc, h) => acc + h.min * (h.id === 'dispositivo-chaja' ? cantidadChaja : 1), 0);

  const totalSoftware = useMemo(() => {
    return seleccionSoftware.reduce(
      (t, p) => ({ min: t.min + p.min, max: t.max + p.max }),
      { min: 0, max: 0 }
    );
  }, [seleccionSoftware]);

  // Golondrina se instala: la puesta en marcha va con el equipo.
  const conGolondrina = hardwareElegidos.includes('dispositivo-golondrina');
  const puestaEnMarcha = conGolondrina ? PUESTA_EN_MARCHA_GOLONDRINA : { min: 0, max: 0 };
  const totalPagoUnicoArs = useMemo(() => {
    const min = totalArsHardware + puestaEnMarcha.min + totalSoftware.min + (aplicarFilamento ? OPCION_FILAMENTO_HARDWARE.min : 0);
    const max = totalArsHardware + puestaEnMarcha.max + totalSoftware.max + (aplicarFilamento ? OPCION_FILAMENTO_HARDWARE.max : 0);
    return { min, max };
  }, [totalArsHardware, puestaEnMarcha.min, puestaEnMarcha.max, totalSoftware, aplicarFilamento]);

  // "Sumar al presupuesto" desde Productos: llega anotado y se marca solo.
  useEffect(() => {
    try {
      const id = sessionStorage.getItem(CLAVE_SUMAR_PRESUPUESTO);
      if (id && DISPOSITIVOS_HARDWARE.some((h) => h.id === id && h.id !== 'dispositivo-tero')) {
        sessionStorage.removeItem(CLAVE_SUMAR_PRESUPUESTO);
        setHardwareElegidos((prev) => (prev.includes(id) ? prev : [...prev, id]));
      }
    } catch { /* sin sessionStorage */ }
  }, []);

  // Lo mensual: abonos elegidos + planes de voz hablada de CHAJÁ.
  const mensualTotal = seleccionAbonos.reduce((t, a) => t + (a.mensual ?? 0), 0) + vozMensual;

  // Mensaje para WhatsApp y Mail
  const itemsMensaje: string[] = [];

  if (seleccionHardware.length > 0) {
    itemsMensaje.push('📦 EQUIPOS (pago único):');
    seleccionHardware.forEach((h) => {
      const unidades = h.id === 'dispositivo-chaja' ? cantidadChaja : 1;
      itemsMensaje.push(`  • ${h.servicio} (${unidades} unidad/es): ${pesos(h.min * unidades)}`);
    });
    if (conGolondrina) itemsMensaje.push(`  • Puesta en marcha de Golondrina: ${pesos(PUESTA_EN_MARCHA_GOLONDRINA.min)} a ${pesos(PUESTA_EN_MARCHA_GOLONDRINA.max)}`);
    if (aplicarFilamento) {
      itemsMensaje.push(`  • Carcasa en color a medida (${colorCarcasa.nombre}, ${colorCarcasa.hex}): +${pesos(OPCION_FILAMENTO_HARDWARE.min)}`);
    } else {
      itemsMensaje.push(`  • Carcasa: Color Negro Mate industrial de serie (incluido)`);
    }
  }

  if (cantidadVoz > 0) {
    itemsMensaje.push(`🔊 CHAJÁ Voz Inteligente: ${cantidadVoz} licencia/s (${planVoz}, hasta ${precioVoz.alertas} alertas mensuales por equipo): ${pesos(vozMensual)}/mes. Requiere activación y servicio Azure configurado.`);
  }

  if (seleccionSoftware.length > 0) {
    itemsMensaje.push('💻 SOFTWARE & AUTOMATIZACIONES (Pago único):');
    seleccionSoftware.forEach((s) => {
      itemsMensaje.push(`  • ${s.servicio} (${textoPrecio(s)})`);
    });
  }

  if (seleccionAbonos.length > 0) {
    itemsMensaje.push('🔄 ABONOS MENSUALES (Cloud/Soporte recurrente):');
    seleccionAbonos.forEach((a) => {
      itemsMensaje.push(`  • ${a.nombre}: ${a.mensual ? `${pesos(a.mensual)}/mes` : 'A consultar'}`);
    });
  }

  const resumenInversion: string[] = [];
  if (totalPagoUnicoArs.max > 0) {
    resumenInversion.push(`Total inicial estimado: ${pesos(totalPagoUnicoArs.min)} a ${pesos(totalPagoUnicoArs.max)}`);
  }
  if (vozMensual > 0) resumenInversion.push(`Voz CHAJÁ: ${pesos(vozMensual)}/mes (${cantidadVoz} equipo/s)`);
  if (mensualTotal > 0) {
    resumenInversion.push(`Total mensual: ${pesos(mensualTotal)}/mes`);
  }

  const mensaje = [
    'Hola MSG Soluciones Digitales, coticé en el presupuestador web y me interesa:',
    '',
    ...itemsMensaje,
    '',
    '📊 RESUMEN ESTIMADO:',
    ...resumenInversion,
    '',
    'Quedo a la espera de que me confirmen el presupuesto. ¡Gracias!',
  ].join('\n');

  const tieneSeleccion = seleccionHardware.length > 0 || seleccionSoftware.length > 0 || seleccionAbonos.length > 0 || cantidadVoz > 0;

  return (
    <section id="facturacion" className="py-5 sm:py-6 bg-transparent border-t border-slate-800/50 relative overflow-x-clip scroll-mt-20">
      <div className="max-w-4xl mx-auto px-5 sm:px-6 lg:px-8 relative z-10">
        {/* Título y pasos en un solo renglón, para que el paso entero entre en la pantalla. */}
        <div id="pasos-presupuesto" className="scroll-mt-20 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 mb-3">
          <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight leading-tight">Armá tu presupuesto en 3 pasos</h2>
        <div role="tablist" aria-label="Pasos del presupuesto" className="flex items-center flex-wrap gap-1.5">
          {PASOS.map((nombre, i) => (
            <button
              key={nombre}
              type="button"
              role="tab"
              aria-selected={paso === i}
              aria-label={nombre}
              onClick={() => setPaso(i)}
              className={`flex items-center gap-1 min-w-0 p-1 rounded-full border text-xs font-bold cursor-pointer ${paso === i ? 'pr-2.5 bg-accion-400 border-accion-400 text-slate-950' : 'sm:pr-2.5 bg-slate-950 border-slate-700 text-slate-200 hover:border-accion-400'}`}
            >
              <span className={`w-5 h-5 shrink-0 rounded-full grid place-items-center text-[11px] leading-none tabular-nums ${paso === i ? 'bg-slate-950 text-accion-400' : 'bg-slate-800 text-white'}`}>{i + 1}</span>
              {/* En el celular solo el paso actual muestra el nombre; los demás, el número. */}
              <span className={`truncate ${paso === i ? '' : 'hidden sm:inline'}`}>{nombre}</span>
            </button>
          ))}
        </div>
        </div>
        {/* Las flechas van a los costados del cuerpo, a media altura de la pantalla, y acompañan al bajar. */}
        <div className="relative">
          <div className="absolute inset-y-0 -left-[15px] sm:-left-12 z-10 pointer-events-none flex flex-col justify-center">
            <button
              type="button"
              aria-label="Paso anterior"
              title="Paso anterior"
              onClick={() => setPaso((x) => Math.max(0, x - 1))}
              disabled={paso === 0}
              className="pointer-events-auto sticky top-[40vh] bottom-[40vh] w-7 h-7 sm:w-9 sm:h-9 grid place-items-center rounded-full bg-slate-950 border border-slate-600 text-white shadow-lg hover:border-accion-400 disabled:opacity-30 cursor-pointer disabled:cursor-default"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          </div>
          <div className="absolute inset-y-0 -right-[15px] sm:-right-12 z-10 pointer-events-none flex flex-col justify-center">
            <button
              type="button"
              aria-label={paso === 2 ? 'Ver el resumen' : 'Paso siguiente'}
              title={paso === 2 ? 'Ver el resumen' : 'Paso siguiente'}
              onClick={() => setPaso((x) => Math.min(PASOS.length - 1, x + 1))}
              disabled={paso === PASOS.length - 1}
              className="pointer-events-auto sticky top-[40vh] bottom-[40vh] w-7 h-7 sm:w-9 sm:h-9 grid place-items-center rounded-full bg-accion-400 hover:bg-accion-300 text-slate-950 shadow-lg disabled:opacity-30 cursor-pointer disabled:cursor-default"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        <div className="space-y-6">
          {/* Columna Izquierda: Opciones estructuradas */}
          <div className="space-y-8">
            
            {/* SECCIÓN 1: DISPOSITIVOS FÍSICOS (HARDWARE PAGO ÚNICO) */}
            <div className={`${paso === 0 ? '' : 'hidden'} p-3.5 sm:p-4 rounded-3xl bg-slate-950 border border-slate-700 relative overflow-hidden`}>
              
              <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5 mb-2.5">
                <h3 className="text-base sm:text-lg font-extrabold text-white">1. Equipos propios <span className="font-semibold text-slate-400">(a pedido)</span></h3>
                <span className="text-xs text-cyan-300 font-semibold">Precios de referencia</span>
              </div>

              {/* Lista de precios: Golondrina Automatización y CHAJÁ (en ese orden) */}
              <ul className="grid grid-cols-1 lg:grid-cols-2 gap-2 sm:gap-2.5 items-start">
                {[
                  {
                    id: 'dispositivo-golondrina',
                    nombre: 'Golondrina Automatización',
                    estado: 'Disponible a demanda',
                    color: 'emerald',
                    equipo: pesos(228_000),
                    extra: 'Puesta en marcha: $300.000 a $500.000 (una vez)',
                    servicio: '$80.000 a $120.000 por mes',
                  },
                  {
                    id: 'dispositivo-chaja',
                    nombre: 'CHAJÁ',
                    estado: 'Disponible a demanda',
                    color: 'emerald',
                    equipo: `${pesos(280_000)} por equipo`,
                    extra: 'La voz hablada es opcional.',
                    servicio: 'Voz hablada desde $35.000 por mes (opcional)',
                  },
                ].map((pr) => (
                  <li key={pr.nombre} className="p-3 rounded-2xl bg-slate-950/70 border border-slate-800 min-w-0">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="text-sm sm:text-base font-extrabold text-white leading-tight">{pr.nombre}</h4>
                      <span className={`hidden sm:inline text-xs font-bold px-2.5 py-1 rounded-full border ${
                        pr.color === 'emerald' ? 'text-emerald-300 border-emerald-500/40 bg-emerald-500/10'
                        : pr.color === 'violet' ? 'text-violet-300 border-violet-500/40 bg-violet-500/10'
                        : 'text-cyan-300 border-cyan-500/40 bg-cyan-500/10'
                      }`}>{pr.estado}</span>
                    </div>
                    <dl className="mt-2 grid grid-cols-2 gap-2 text-[13px] leading-snug">
                      <div className="px-2.5 py-1.5 rounded-xl bg-slate-900 border border-slate-800">
                        <dt className="text-[11px] text-slate-400">Equipo (pago único)</dt>
                        <dd className="mt-0.5 font-bold text-white">{pr.equipo}</dd>
                      </div>
                      <div className="px-2.5 py-1.5 rounded-xl bg-slate-900 border border-slate-800">
                        <dt className="text-[11px] text-slate-400">Servicio mensual</dt>
                        <dd className="mt-0.5 font-bold text-white">{pr.servicio}</dd>
                      </div>
                    </dl>
                    <p className="mt-1.5 text-[11px] sm:text-xs leading-tight text-slate-400">{pr.extra}</p>
                    {pr.id !== 'dispositivo-tero' && (
                      <div className="mt-2 flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => alternarHardware(pr.id)}
                          aria-pressed={hardwareElegidos.includes(pr.id)}
                          aria-label={hardwareElegidos.includes(pr.id) ? '✓ Sumado al presupuesto' : '+ Sumar al presupuesto'}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-bold transition-colors cursor-pointer ${
                            hardwareElegidos.includes(pr.id)
                              ? 'bg-emerald-400 text-slate-950 hover:bg-emerald-300'
                              : 'border border-cyan-500/50 text-cyan-300 hover:bg-cyan-500/10'
                          }`}
                        >
                          {hardwareElegidos.includes(pr.id) ? '✓ Sumado al presupuesto' : '+ Sumar al presupuesto'}
                        </button>
                        {pr.id === 'dispositivo-chaja' && chajaSeleccionado && (
                          <label className="flex items-center gap-2 text-sm text-slate-300">
                            Cantidad
                            <input
                              aria-label="Cantidad de equipos CHAJÁ"
                              type="number"
                              min={1}
                              max={100}
                              value={cantidadChaja}
                              onChange={(e) => setCantidadChaja(Math.max(1, Math.min(100, Number(e.target.value) || 1)))}
                              className="w-16 bg-slate-900 border border-slate-600 rounded-lg px-1.5 py-1 text-white"
                            />
                          </label>
                        )}
                      </div>
                    )}
                    {pr.nombre === 'CHAJÁ' && (
                      <div className="mt-2.5 pt-2.5 border-t border-slate-800">
                        {/* En el celular los planes de voz se abren con un toque, para que el paso entre en la pantalla. */}
                        <button type="button" onClick={() => setVozAbierta((v) => !v)} aria-expanded={vozAbierta} className="lg:hidden w-full flex items-center justify-between gap-2 text-sm font-bold text-white cursor-pointer">
                          Voz hablada (opcional) <span className="text-cyan-300 text-xs">{vozAbierta ? 'Ocultar planes' : 'Ver planes'}</span>
                        </button>
                        <h5 className="hidden lg:block text-sm font-bold text-white">Planes de voz hablada (opcional, por equipo)</h5>
                        <div className={`${vozAbierta || cantidadVoz > 0 ? '' : 'max-lg:hidden'}`}>
                        <div className="mt-2 grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-1.5" role="radiogroup" aria-label="Plan de voz de CHAJÁ">
                          {([
                            { id: 'esencial', nombre: 'Esencial' },
                            { id: 'profesional', nombre: 'Profesional' },
                            { id: 'industrial', nombre: 'Industrial' },
                          ] as const).map((pl) => {
                            const elegido = planVoz === pl.id;
                            return (
                              <button
                                key={pl.id}
                                type="button"
                                role="radio"
                                aria-checked={elegido}
                                onClick={() => {
                                  setPlanVoz(pl.id);
                                  if (cantidadVoz === 0) setCantidadVoz(1);
                                  // La voz va con CHAJÁ: si todavía no lo sumaste, se suma solo.
                                  if (!chajaSeleccionado) setHardwareElegidos((prev) => [...prev, 'dispositivo-chaja']);
                                  avisar(`✓ Sumaste la voz hablada (${pl.nombre}) a CHAJÁ`);
                                }}
                                className={`text-left p-2 rounded-xl border transition-colors cursor-pointer ${elegido && cantidadVoz > 0 ? 'bg-cyan-950/60 border-cyan-400 ring-1 ring-cyan-400' : 'bg-slate-900 border-slate-700 hover:border-slate-500'}`}
                              >
                                <span className="block text-xs font-bold text-white">{pl.nombre}</span>
                                <span className="inline-flex items-baseline gap-1 text-sm font-extrabold text-cyan-300">{pesos(planesVoz[pl.id].ars)}<span className="shrink-0 whitespace-nowrap text-xs font-semibold text-slate-400">/mes</span></span>
                                <span className="block text-[10.5px] leading-tight text-slate-400">Hasta {planesVoz[pl.id].alertas.toLocaleString('es-AR')} alertas</span>
                              </button>
                            );
                          })}
                        </div>
                        <label className="mt-2 flex flex-wrap items-center gap-2 text-sm text-slate-300">
                          ¿En cuántos equipos? <span className="text-slate-400">(opcional)</span>
                          <input
                            aria-label="Equipos CHAJÁ con voz"
                            type="number"
                            min={0}
                            max={100}
                            value={cantidadVoz}
                            onChange={(e) => setCantidadVoz(Math.max(0, Math.min(100, Number(e.target.value) || 0)))}
                            className="w-16 bg-slate-900 border border-slate-600 rounded-lg px-1.5 py-1 text-white"
                          />
                        </label>
                        {cantidadVoz > 0 && (
                          <p className="mt-1.5 text-sm font-semibold text-cyan-300">Voz: {pesos(vozMensual)} por mes · {cantidadVoz} equipo{cantidadVoz > 1 ? 's' : ''}</p>
                        )}
                        </div>
                      </div>
                    )}
                  </li>
                ))}
              </ul>
              {tieneHardware && (
                <label className="mt-2.5 flex items-center gap-2 text-sm text-slate-300 cursor-pointer">
                  <input type="checkbox" checked={filamentoPersonalizado} onChange={(e) => setFilamentoPersonalizado(e.target.checked)} className="w-4 h-4 accent-cyan-400" />
                  Carcasa con el color de mi marca (+{pesos(OPCION_FILAMENTO_HARDWARE.min)})
                </label>
              )}
              {aplicarFilamento && (
                <div className="mt-3 p-3 rounded-xl bg-slate-900 border border-slate-700">
                  <p className="text-sm font-bold text-white">Elegí el color</p>
                  <div role="radiogroup" aria-label="Color de la carcasa" className="mt-2 flex flex-wrap items-center gap-2">
                    {COLORES_CARCASA.map((c) => (
                      <button
                        key={c.nombre}
                        type="button"
                        role="radio"
                        aria-checked={colorCarcasa.hex === c.hex}
                        aria-label={c.nombre}
                        title={c.nombre}
                        onClick={() => setColorCarcasa(c)}
                        className={`w-8 h-8 rounded-full border-2 cursor-pointer ${colorCarcasa.hex === c.hex ? 'border-accion-400 ring-2 ring-accion-400' : 'border-slate-500'}`}
                        style={{ background: c.hex }}
                      />
                    ))}
                    <label className="flex items-center gap-1.5 text-xs text-slate-300 cursor-pointer">
                      <input
                        type="color"
                        aria-label="Otro color"
                        value={colorCarcasa.hex}
                        onChange={(e) => setColorCarcasa({ nombre: 'A medida', hex: e.target.value.toUpperCase() })}
                        className="w-8 h-8 p-0 rounded-md border border-slate-500 bg-transparent cursor-pointer"
                      />
                      Otro
                    </label>
                  </div>
                  <p className="mt-2 text-xs text-slate-400">Elegiste: <b className="text-white">{colorCarcasa.nombre}</b> ({colorCarcasa.hex}). Confirmamos la disponibilidad del color en el diagnóstico.</p>
                </div>
              )}
              <p className="mt-2 text-[11px] sm:text-xs leading-snug text-slate-400">
                De serie se entregan en negro mate. Color de tu marca: +{pesos(OPCION_FILAMENTO_HARDWARE.min)}. El servicio mensual se da de baja cuando quieras.
              </p>
            </div>

            {/* SECCIÓN 2: SOFTWARE & AUTOMATIZACIONES (PAGO ÚNICO) */}
            <div className={`${paso === 1 ? '' : 'hidden'} p-3.5 sm:p-4 rounded-3xl bg-slate-950 border border-slate-700`}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5 mb-2.5">
                <h3 className="text-base sm:text-lg font-extrabold text-white">2. Servicios <span className="font-semibold text-slate-400">(pago único)</span></h3>
                <span className="text-xs text-violet-300 font-semibold">Elegí los que necesites</span>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-3 gap-1 sm:gap-2">
                {SERVICIOS_SOFTWARE.map((s) => {
                  const activo = softwareElegidos.includes(s.id);
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => alternarSoftware(s.id)}
                      data-servicio={s.id}
                      aria-pressed={activo}
                      title={s.incluye}
                      className={`text-left px-1.5 py-1 sm:px-3 sm:py-2 rounded-xl border transition-all cursor-pointer flex items-start gap-1.5 sm:gap-2 ${
                        activo
                          ? 'bg-violet-950/40 border-violet-400/80 shadow-lg shadow-violet-500/10'
                          : 'bg-slate-900/80 border-slate-800 hover:border-slate-600'
                      }`}
                    >
                      <span
                        className={`mt-0.5 w-4 h-4 sm:w-5 sm:h-5 shrink-0 rounded-md border flex items-center justify-center ${
                          activo ? 'bg-violet-400 border-violet-400 text-slate-950' : 'border-slate-500'
                        }`}
                      >
                        {activo && <Check className="w-3.5 h-3.5" strokeWidth={3} />}
                      </span>
                      {/* En el celular: nombre a la izquierda y precio a la derecha, en un renglón. */}
                      <span className="flex-1 min-w-0 block">
                        <div className="flex items-start justify-between gap-2 min-w-0">
                          <span className="block font-bold text-white text-xs sm:text-sm leading-tight">{s.servicio}</span>
                          {s.badge && (
                            <span className="hidden sm:inline shrink-0 text-[10px] font-mono px-2 py-0.5 rounded bg-violet-500/20 text-violet-300 border border-violet-500/30 font-semibold">
                              {s.badge}
                            </span>
                          )}
                        </div>
                        <span className="block mt-0.5 text-[10px] min-[380px]:text-[10.5px] sm:text-xs leading-tight font-semibold text-violet-300">
                          {textoPrecio(s).replace(/^./, (c) => c.toUpperCase())}{s.badge === 'Por mes' && <span className="sm:hidden"> /mes</span>}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* SECCIÓN 3: ABONOS MENSUALES (SERVICIO RECURRENTE OPCIONAL) */}
            <div className={`${paso === 2 ? '' : 'hidden'} p-3.5 sm:p-4 rounded-3xl bg-slate-950 border border-slate-700`}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5 mb-2.5">
                <h3 className="text-base sm:text-lg font-extrabold text-white">3. Abonos mensuales <span className="font-semibold text-slate-400">(opcionales)</span></h3>
                <span className="text-xs text-sky-300 font-semibold">El abono es el servicio, no el equipo</span>
              </div>

              <div className="grid grid-cols-1 gap-2">
                {ABONOS.map((a) => {
                  const activo = abonosElegidos.includes(a.id);
                  const Icono = a.id === 'tero' ? ShieldCheck : a.id === 'golondrina' ? Workflow : a.id === 'carancho' ? Bot : Wrench;
                  return (
                    <button
                      key={a.id}
                      type="button"
                      onClick={() => !a.proximamente && alternarAbono(a.id)}
                      disabled={a.proximamente}
                      aria-pressed={activo}
                      className={`text-left px-3 py-2.5 rounded-2xl border transition-all cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-x-3 gap-y-1 ${
                        activo ? 'bg-sky-950/40 border-sky-400 shadow-md shadow-sky-500/10' : 'bg-slate-900/70 border-slate-800 hover:border-slate-600'
                      } ${a.proximamente ? 'opacity-65 cursor-default' : ''}`}
                    >
                      <div className="flex items-start gap-3 flex-1 min-w-0">
                        <span
                          className={`mt-0.5 sm:mt-0 w-5 h-5 shrink-0 rounded-md border flex items-center justify-center ${
                            activo ? 'bg-sky-400 border-sky-400 text-slate-950' : 'border-slate-500'
                          }`}
                        >
                          {activo && <Check className="w-3.5 h-3.5" strokeWidth={3} />}
                        </span>
                        <Icono className="hidden sm:block w-5 h-5 text-sky-300 shrink-0 mt-0.5" />
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-bold text-white text-sm sm:text-base">{a.nombre}</span>
                            {a.esServicioParaHardware && (
                              <span className="text-xs sm:text-[10px] font-mono px-2 py-0.5 rounded bg-sky-500/20 text-sky-300 border border-sky-500/30">
                                Servicio Cloud para Hardware
                              </span>
                            )}
                          </div>
                          <p className="hidden sm:block text-xs text-slate-400 mt-1 leading-relaxed">{a.detalle}</p>
                        </div>
                      </div>

                      <div className="sm:text-right shrink-0 pl-8 sm:pl-0">
                        <span className="text-sm font-extrabold text-sky-300 whitespace-nowrap">
                          {a.proximamente ? `Próximamente${a.mensualUsd ? ` · ${dolares(a.mensualUsd)}/mes` : ''}` : a.mensual === null ? 'A consultar' : `desde ${pesos(a.mensual)}/mes`}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>


          </div>

          {paso < 3 && (
            <div className="flex justify-end pt-1">
              <button
                type="button"
                onClick={() => setPaso((actual) => Math.min(3, actual + 1))}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-accion-400 hover:bg-accion-300 text-slate-950 text-sm font-extrabold shadow-lg transition-colors cursor-pointer"
              >
                {paso === 0 ? 'Continuar a servicios' : paso === 1 ? 'Continuar a abonos' : 'Ver resumen'}
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Solapa 4: el resumen de lo elegido. Aparece recién al terminar de elegir, no debajo de cada paso. */}
          {/* data-sin-asistente: Marcio se corre si queda encima del resumen (tapaba el botón de pedir presupuesto) */}
          <div
            id="ticket-presupuesto"
            data-sin-asistente
            aria-label="Resumen de tu presupuesto"
            className={`${paso === 3 ? '' : 'hidden'} p-4 sm:p-5 rounded-2xl bg-slate-950 border border-accion-400 scroll-mt-20 max-w-xl mx-auto w-full`}
          >
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2 text-cyan-400 text-xs font-mono">
                <Sparkles className="w-4 h-4" />
                <span>Resumen de tu presupuesto</span>
              </div>
              <span className="text-xs sm:text-[10px] font-mono text-slate-400 px-2 py-0.5 rounded bg-slate-800">
                MSG<span className="text-cyan-400"> Soluciones Digitales</span>
              </span>
            </div>

            {!tieneSeleccion ? (
              <div className="py-3 text-center text-slate-400 text-xs">
                <Calculator className="w-5 h-5 text-slate-600 mx-auto mb-1" />
                <p>Todavía no elegiste nada. Marcá lo que te interesa y acá ves el total.</p>
                <button type="button" onClick={() => setPaso(0)} className="mt-3 px-3 py-1.5 rounded-lg border border-slate-600 hover:border-white text-xs font-bold text-white cursor-pointer">← Volver a elegir</button>
              </div>
            ) : (
              <div className="mt-4 space-y-4">
                {/* Desglose Hardware */}
                {seleccionHardware.length > 0 && (
                  <div className="space-y-1.5">
                    <div className="text-xs sm:text-[11px] font-mono uppercase tracking-wider text-cyan-400 font-bold flex items-center gap-1.5">
                      <Cpu className="w-3.5 h-3.5" />
                      <span>Equipos (pago único)</span>
                    </div>
                    {seleccionHardware.map((h) => (
                      <div key={h.id} className="flex justify-between items-center gap-2 text-sm text-slate-300">
                        <span className="flex-1 min-w-0 leading-snug">{nombreEquipo(h.servicio)}{h.id === 'dispositivo-chaja' && cantidadChaja > 1 ? ` × ${cantidadChaja}` : ''}</span>
                        <span className="font-bold text-white font-mono shrink-0">{pesos(h.min * (h.id === 'dispositivo-chaja' ? cantidadChaja : 1))}</span>
                        <button type="button" onClick={() => setAQuitar({ nombre: nombreEquipo(h.servicio), quitar: () => alternarHardware(h.id) })} aria-label={`Quitar ${nombreEquipo(h.servicio)} del presupuesto`} title="Quitar" className="shrink-0 w-6 h-6 grid place-items-center rounded-md border border-slate-700 text-slate-300 hover:border-red-400 hover:text-red-300 cursor-pointer"><X className="w-3.5 h-3.5" /></button>
                      </div>
                    ))}
                    {conGolondrina && (
                      <div className="flex justify-between items-center gap-2 text-sm text-slate-300">
                        <span className="flex-1 min-w-0 leading-snug">Puesta en marcha de Golondrina</span>
                        <span className="font-bold text-white font-mono shrink-0">{pesos(PUESTA_EN_MARCHA_GOLONDRINA.min)} a {pesos(PUESTA_EN_MARCHA_GOLONDRINA.max)}</span>
                        <span className="shrink-0 w-6" aria-hidden="true" />
                      </div>
                    )}
                    {aplicarFilamento && (
                      <div className="flex justify-between items-center gap-2 text-sm text-cyan-300 pl-2 border-l-2 border-cyan-400">
                        <span className="flex-1 flex items-center gap-1.5"><span className="w-3.5 h-3.5 rounded-full border border-slate-400 shrink-0" style={{ background: colorCarcasa.hex }} /> Carcasa color {colorCarcasa.nombre.toLowerCase()}</span>
                        <span className="font-mono text-white shrink-0">+{pesos(OPCION_FILAMENTO_HARDWARE.min)}</span>
                        <button type="button" onClick={() => setAQuitar({ nombre: 'el color de carcasa a medida', quitar: () => setFilamentoPersonalizado(false) })} aria-label={`Quitar ${'el color de carcasa a medida'} del presupuesto`} title="Quitar" className="shrink-0 w-6 h-6 grid place-items-center rounded-md border border-slate-700 text-slate-300 hover:border-red-400 hover:text-red-300 cursor-pointer"><X className="w-3.5 h-3.5" /></button>
                      </div>
                    )}
                  </div>
                )}

                {cantidadVoz > 0 && (
                  <div className="flex justify-between items-center gap-2 text-sm text-cyan-300 border-t border-slate-700 pt-2">
                    <span className="flex-1">CHAJÁ Voz Inteligente · {cantidadVoz} licencia/s ({planVoz})</span>
                    <span className="font-mono text-white shrink-0">{pesos(vozMensual)}/mes</span>
                    <button type="button" onClick={() => setAQuitar({ nombre: 'la voz hablada de CHAJÁ', quitar: () => setCantidadVoz(0) })} aria-label={`Quitar ${'la voz hablada de CHAJÁ'} del presupuesto`} title="Quitar" className="shrink-0 w-6 h-6 grid place-items-center rounded-md border border-slate-700 text-slate-300 hover:border-red-400 hover:text-red-300 cursor-pointer"><X className="w-3.5 h-3.5" /></button>
                  </div>
                )}

                {/* Desglose Software */}
                {seleccionSoftware.length > 0 && (
                  <div className="space-y-1.5 pt-2 border-t border-slate-800/80">
                    <div className="text-xs sm:text-[11px] font-mono uppercase tracking-wider text-violet-400 font-bold flex items-center gap-1.5">
                      <Workflow className="w-3.5 h-3.5" />
                      <span>Software & Automatización (Pago Único)</span>
                    </div>
                    {seleccionSoftware.map((s) => (
                      <div key={s.id} className="flex justify-between items-center gap-2 text-sm text-slate-300">
                        <span className="flex-1 min-w-0 leading-snug">{s.servicio}</span>
                        <span className="text-slate-400 shrink-0 text-xs">{s.consultar ? 'A consultar' : s.max === 0 ? 'Gratis' : `desde ${pesos(s.min)}`}</span>
                        <button type="button" onClick={() => setAQuitar({ nombre: s.servicio, quitar: () => alternarSoftware(s.id) })} aria-label={`Quitar ${s.servicio} del presupuesto`} title="Quitar" className="shrink-0 w-6 h-6 grid place-items-center rounded-md border border-slate-700 text-slate-300 hover:border-red-400 hover:text-red-300 cursor-pointer"><X className="w-3.5 h-3.5" /></button>
                      </div>
                    ))}
                  </div>
                )}

                {/* Desglose Abonos */}
                {seleccionAbonos.length > 0 && (
                  <div className="space-y-1.5 pt-2 border-t border-slate-800/80">
                    <div className="text-xs sm:text-[11px] font-mono uppercase tracking-wider text-sky-400 font-bold flex items-center gap-1.5">
                      <HardDrive className="w-3.5 h-3.5" />
                      <span>Abonos Cloud & Soporte (Mensual)</span>
                    </div>
                    {seleccionAbonos.map((a) => (
                      <div key={a.id} className="flex justify-between items-center gap-2 text-sm text-slate-300">
                        <span className="flex-1 min-w-0 leading-snug">{a.nombre}</span>
                        <span className="text-sky-300 shrink-0 font-medium text-xs">
                          {a.mensual ? `${pesos(a.mensual)}/mes` : 'A consultar'}
                        </span>
                        <button type="button" onClick={() => setAQuitar({ nombre: a.nombre, quitar: () => alternarAbono(a.id) })} aria-label={`Quitar ${a.nombre} del presupuesto`} title="Quitar" className="shrink-0 w-6 h-6 grid place-items-center rounded-md border border-slate-700 text-slate-300 hover:border-red-400 hover:text-red-300 cursor-pointer"><X className="w-3.5 h-3.5" /></button>
                      </div>
                    ))}
                  </div>
                )}

                {/* Totales Resumen */}
                <div className="mt-4 pt-4 border-t-2 border-slate-700/80 space-y-2">
                  {(seleccionHardware.length > 0 || seleccionSoftware.length > 0) && (
                    <div>
                      <div className="text-xs text-slate-400 font-medium">Inversión Inicial Estimada (Pago Único):</div>
                      <div className="text-2xl font-black text-white">
                        {pesos(totalPagoUnicoArs.min)}
                        {totalPagoUnicoArs.min !== totalPagoUnicoArs.max && (
                          <span className="text-slate-400 text-base font-semibold"> a {pesos(totalPagoUnicoArs.max)}</span>
                        )}
                      </div>
                    </div>
                  )}

                  {mensualTotal > 0 && (
                    <div className="pt-2 border-t border-slate-800">
                      <div className="text-xs text-slate-400 font-medium">Total mensual (abonos y voz):</div>
                      <div className="text-lg font-bold text-sky-300">
                        +{pesos(mensualTotal)} <span className="text-xs font-normal text-slate-400">/ mes</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            <div className="mt-3 flex flex-wrap justify-center gap-2">
              <a
                href={whatsappLink(tieneSeleccion ? mensaje : 'Hola MSG Soluciones Digitales, quiero pedir el diagnóstico inicial gratuito y un presupuesto.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg boton-verde text-slate-950 font-bold text-xs transition-all cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                Pedir por WhatsApp
              </a>
            </div>

            <p className="mt-4 text-xs sm:text-[11px] leading-relaxed text-slate-400">
              Precio orientativo. Después del diagnóstico inicial gratuito te pasamos un presupuesto cerrado.
            </p>
          </div>
        </div>
        </div>
      </div>
      {/* Cartel para confirmar que se quita algo del presupuesto. */}
      {aQuitar && (
        <div className="fixed inset-0 z-[90] grid place-items-center p-4">
          <button type="button" aria-label="Cancelar" onClick={() => setAQuitar(null)} className="absolute inset-0 bg-black/75 cursor-default" />
          <div role="alertdialog" aria-modal="true" aria-labelledby="titulo-quitar" className="relative w-[min(26rem,100%)] p-5 rounded-2xl bg-slate-950 border border-slate-600 shadow-2xl">
            <h3 id="titulo-quitar" className="text-lg font-bold text-white">¿Quitar del presupuesto?</h3>
            <p className="mt-2 text-sm text-slate-300">Vas a quitar <b className="text-white">{aQuitar.nombre}</b> de tu presupuesto.</p>
            <div className="mt-5 flex justify-end gap-2">
              <button type="button" autoFocus onClick={() => setAQuitar(null)} className="px-4 py-2 rounded-xl border border-slate-600 hover:border-white text-sm font-bold text-white cursor-pointer">Cancelar</button>
              <button type="button" onClick={() => { aQuitar.quitar(); setAQuitar(null); }} className="px-4 py-2 rounded-xl bg-red-500 hover:bg-red-400 text-sm font-bold text-white blanco-fijo cursor-pointer">Confirmar</button>
            </div>
          </div>
        </div>
      )}
      {/* El total te acompaña abajo mientras sumás cosas; tocalo para ir a la solapa Resumen. */}
      {tieneSeleccion && paso !== 3 && (
        <div className="fixed z-[60] left-3 right-24 lg:left-auto lg:right-28 lg:w-[27rem] bottom-4 flex items-center gap-2 p-2 rounded-xl bg-[#0B1F3A]/95 border border-cyan-400/60 shadow-2xl shadow-black/60 backdrop-blur">
          <button
            type="button"
            onClick={() => setPaso(3)}
            className="flex-1 min-w-0 flex items-center justify-between gap-2 text-left cursor-pointer"
            aria-label="Ver resumen del presupuesto"
          >
            <span className="min-w-0 leading-tight">
              <span className="block text-[11px] font-mono text-cyan-300">Tu presupuesto</span>
              <span className="block text-xs font-bold text-white truncate">
                ${totalPagoUnicoArs.min.toLocaleString('es-AR')}
                {totalPagoUnicoArs.max > totalPagoUnicoArs.min ? ` a ${totalPagoUnicoArs.max.toLocaleString('es-AR')}` : ''}
                {mensualTotal > 0 ? ` + ${mensualTotal.toLocaleString('es-AR')}/mes` : ''}
              </span>
            </span>
            <span className="text-xs font-bold text-slate-950 bg-accion-400 px-2.5 py-1.5 rounded-lg shrink-0">Ver</span>
          </button>
          <a
            href={whatsappLink(mensaje)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Pedir presupuesto por WhatsApp"
            title="Pedir presupuesto por WhatsApp"
            className="shrink-0 inline-flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-lg bg-[#25D366] hover:bg-[#1ebe5d] text-slate-950 text-xs font-extrabold transition-colors"
          >
            <MessageCircle className="w-4 h-4 fill-current" />
            <span className="hidden min-[390px]:inline">Pedir</span>
          </a>
        </div>
      )}
    </section>
  );
};
