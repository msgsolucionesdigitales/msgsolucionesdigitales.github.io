'use client';

// Rueda de servicios: los servicios giran alrededor de un centro. Se arrastra para girarla,
// se toca un ícono para elegirlo o se usan las flechas. El elegido sube arriba y se explica al costado.
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Hand } from 'lucide-react';
import { SERVICES } from '../ServicesSection';
import { dosTonos, CATEGORIAS_RUEDA as CATEGORIAS, ORDEN_CATEGORIAS, type CategoriaId } from '../../data/categorias';
import { irA, navegar } from '../../rutas';
import { whatsappLink } from '../../data/contact';

// Agrupados por área: cada color ocupa un tramo de la rueda.
// (Se arma al primer uso: al cargar el módulo, SERVICES todavía puede no estar listo.)
let ITEMS: typeof SERVICES = [];
let N = 1;
let PASO = 360;
const preparar = () => {
  if (ITEMS.length) return;
  ITEMS = ORDEN_CATEGORIAS.flatMap((c) => SERVICES.filter((s) => s.categoria === c));
  N = ITEMS.length;
  PASO = 360 / N;
};
const RADIO = 41; // % del lado de la rueda

/** Llevar un ángulo al rango (-180, 180] */
const corto = (a: number) => ((((a + 180) % 360) + 360) % 360) - 180;

export const RuedaServicios: React.FC = () => {
  preparar();
  const [elegido, setElegido] = useState(0);
  const [filtro, setFiltro] = useState<CategoriaId | null>(null);
  const [giro, setGiro] = useState(0); // grados
  // Cuando alguien la toca, espera unos segundos y sigue girando sola.
  const pausaHasta = useRef(0);
  const setTocado = (_: boolean) => { pausaHasta.current = Date.now() + 6000; };

  const giroRef = useRef(0);
  const destino = useRef(0);
  const arrastre = useRef<{ desde: number; giro: number; movio: boolean } | null>(null);
  const caja = useRef<HTMLDivElement>(null);
  const cuadro = useRef(0);

  // Animación suave hacia el destino.
  const animar = useCallback(() => {
    cancelAnimationFrame(cuadro.current);
    const tick = () => {
      const falta = destino.current - giroRef.current;
      if (Math.abs(falta) < 0.05) {
        giroRef.current = destino.current;
        setGiro(giroRef.current);
        return;
      }
      giroRef.current += falta * 0.14;
      setGiro(giroRef.current);
      cuadro.current = requestAnimationFrame(tick);
    };
    cuadro.current = requestAnimationFrame(tick);
  }, []);
  useEffect(() => () => cancelAnimationFrame(cuadro.current), []);

  // El elegido va arriba (-90°): se gira por el camino más corto.
  const elegir = useCallback((i: number, haciaLaDerecha = false) => {
    const n = ((i % N) + N) % N;
    setElegido(n);
    let d = corto(-n * PASO - giroRef.current);
    if (haciaLaDerecha && d < 0) d += 360;
    destino.current = giroRef.current + d;
    animar();
  }, [animar]);

  // Gira sola hacia la derecha, mostrando un servicio tras otro.
  const elegidoRef = useRef(0);
  elegidoRef.current = elegido;
  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const t = window.setInterval(() => {
      if (Date.now() < pausaHasta.current || arrastre.current || document.hidden) return;
      elegir(elegidoRef.current - 1, true);
    }, 2600);
    return () => window.clearInterval(t);
  }, [elegir]);

  const anguloDe = (e: React.PointerEvent) => {
    const r = caja.current!.getBoundingClientRect();
    return (Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)) * 180) / Math.PI;
  };
  const alBajar = (e: React.PointerEvent) => {
    setTocado(true);
    cancelAnimationFrame(cuadro.current);
    arrastre.current = { desde: anguloDe(e), giro: giroRef.current, movio: false };
  };
  const alMover = (e: React.PointerEvent) => {
    const a = arrastre.current;
    if (!a) return;
    const d = corto(anguloDe(e) - a.desde);
    if (!a.movio && Math.abs(d) < 3) return;
    if (!a.movio) {
      a.movio = true;
      caja.current?.setPointerCapture(e.pointerId);
    }
    giroRef.current = a.giro + d;
    destino.current = giroRef.current;
    setGiro(giroRef.current);
    // Mientras gira, el que pasa por arriba queda elegido.
    setElegido((((Math.round(-giroRef.current / PASO) % N) + N) % N));
  };
  const alSoltar = () => {
    const a = arrastre.current;
    arrastre.current = null;
    if (a?.movio) elegir(Math.round(-giroRef.current / PASO));
  };

  const s = ITEMS[elegido];
  const cat = CATEGORIAS[s.categoria];
  const Icono = s.icon;

  // Tramos de color de la rueda (uno por área).
  const tramos = useMemo(() => {
    let desde = 0;
    return ORDEN_CATEGORIAS.map((c) => {
      const cuantos = ITEMS.filter((x) => x.categoria === c).length;
      const t = { c, desde, cuantos };
      desde += cuantos;
      return t;
    });
  }, []);
  const CIRC = 2 * Math.PI * RADIO;

  return (
    <div>
      {/* Áreas: tocá una para ver solo esos servicios */}
      <div className="flex flex-wrap gap-2 mb-6" role="group" aria-label="Áreas de servicio">
        {ORDEN_CATEGORIAS.map((c) => {
          const activa = filtro === c;
          const k = CATEGORIAS[c];
          return (
            <button
              key={c}
              type="button"
              aria-pressed={activa}
              onClick={() => {
                setTocado(true);
                const nueva = activa ? null : c;
                setFiltro(nueva);
                if (nueva) elegir(ITEMS.findIndex((x) => x.categoria === nueva));
              }}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full border text-xs sm:text-sm font-semibold cursor-pointer transition-colors"
              style={activa ? { background: k.hex, borderColor: k.hex, color: '#071426' } : { borderColor: `${k.hex}`, color: dosTonos('#1E293B', '#E2E8F0') }}
            >
              <span className="w-2.5 h-2.5 rounded-full" style={{ background: activa ? '#071426' : k.hex }} />
              {k.nombre}
            </button>
          );
        })}
      </div>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,460px)_minmax(0,1fr)] items-center">
        {/* La rueda */}
        <div
          ref={caja}
          role="group"
          aria-label="Rueda de servicios: arrastrala o usá las flechas del teclado"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') { setTocado(true); elegir(elegido + 1); e.preventDefault(); }
            if (e.key === 'ArrowLeft') { setTocado(true); elegir(elegido - 1); e.preventDefault(); }
          }}
          onPointerDown={alBajar}
          onPointerMove={alMover}
          onPointerUp={alSoltar}
          onPointerCancel={alSoltar}
          className="relative w-full max-w-[460px] aspect-square mx-auto select-none touch-pan-y cursor-grab active:cursor-grabbing rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
        >
          <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full" aria-hidden="true">
            <circle cx="50" cy="50" r="30" fill="none" stroke="#1C3557" strokeWidth="0.4" strokeDasharray="1 2" />
            <g transform={`rotate(${giro - 90 - PASO / 2} 50 50)`}>
              {tramos.map(({ c, desde, cuantos }) => (
                <circle
                  key={c}
                  cx="50"
                  cy="50"
                  r={RADIO}
                  fill="none"
                  stroke={CATEGORIAS[c].hex}
                  strokeOpacity={filtro && filtro !== c ? 0.15 : 0.7}
                  strokeWidth="0.8"
                  strokeLinecap="round"
                  strokeDasharray={`${(cuantos / N) * CIRC - 2.5} ${CIRC}`}
                  strokeDashoffset={-((desde / N) * CIRC + 1.25)}
                />
              ))}
            </g>
            {/* Marca de "elegido", arriba */}
            <path d="M50 1.5 L47.6 -2 L52.4 -2 Z" transform="translate(0 4)" fill={cat.hex} />
          </svg>

          {ITEMS.map((x, i) => {
            const ang = ((i * PASO + giro - 90) * Math.PI) / 180;
            const k = CATEGORIAS[x.categoria];
            const es = i === elegido;
            const apagado = !!filtro && filtro !== x.categoria;
            const I = x.icon;
            return (
              <button
                key={x.id}
                type="button"
                aria-label={x.title}
                aria-pressed={es}
                title={x.title}
                onClick={() => { if (!arrastre.current?.movio) { setTocado(true); elegir(i); } }}
                className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full flex items-center justify-center border-2 cursor-pointer transition-[width,height,opacity,background-color] duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                style={{
                  left: `${50 + RADIO * Math.cos(ang)}%`,
                  top: `${50 + RADIO * Math.sin(ang)}%`,
                  width: es ? '15.5%' : '11.5%',
                  height: es ? '15.5%' : '11.5%',
                  borderColor: k.hex,
                  background: es ? k.hex : dosTonos('#FFFFFF', '#0B1F3A'),
                  color: es ? '#071426' : dosTonos(k.texto, k.hex),
                  opacity: apagado ? 0.25 : 1,
                  boxShadow: es ? `0 0 0 6px ${k.hex}22, 0 0 28px ${k.hex}66` : 'none',
                  zIndex: es ? 2 : 1,
                }}
              >
                <I className="w-[46%] h-[46%]" strokeWidth={2} />
              </button>
            );
          })}

          {/* Centro: el servicio elegido */}
          <div className="absolute inset-[24%] rounded-full bg-[#071426] border flex flex-col items-center justify-center text-center px-3 pointer-events-none" style={{ borderColor: `${cat.hex}88`, boxShadow: `inset 0 0 40px ${cat.hex}22` }}>
            <span className="text-sm sm:text-lg font-extrabold text-white leading-tight">{s.title}</span>
          </div>
        </div>

        {/* El detalle */}
        <div className="min-w-0">
          {/* Los trece textos van apilados en la misma celda y se ve solo el elegido: el bloque mide siempre
              lo que el más largo, así los botones de abajo no se mueven al pasar de un servicio a otro,
              con cualquier tamaño de letra o de pantalla. */}
          <div data-detalle-rueda className="grid">
            {ITEMS.map((it, i) => {
              const c = CATEGORIAS[it.categoria];
              const activo = i === elegido;
              return (
                <div key={it.id} aria-hidden={!activo} aria-live={activo ? 'polite' : undefined} className={`col-start-1 row-start-1 min-w-0 ${activo ? '' : 'invisible'}`}>
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono uppercase tracking-[0.14em] border" style={{ color: dosTonos(c.texto, c.hex), borderColor: `${c.hex}`, background: `${c.hex}22` }}>
                    <span className="w-2 h-2 rounded-full" style={{ background: c.hex }} />
                    {c.nombre}
                  </span>
                  <h3 className="mt-3 text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-tight">{it.title}</h3>
                  <p className="mt-2 text-base sm:text-lg text-slate-200 leading-relaxed">{it.description}</p>
                  <ul className="mt-4 space-y-2">
                    {it.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5 text-[15px] text-slate-300 leading-snug">
                        <Check className="w-4 h-4 shrink-0 mt-1" style={{ color: dosTonos(c.texto, c.hex) }} />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <button type="button" onClick={() => irA(`servicio-${s.id}`, true)} className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-slate-950 cursor-pointer transition-transform" style={{ background: cat.hex }}>
              Ver este servicio <ArrowRight className="w-4 h-4" />
            </button>
            <a href={whatsappLink(`Hola MSG Soluciones Digitales, quiero consultar por el servicio «${s.title}». Mi negocio es: `)} target="_blank" rel="noopener noreferrer" className="boton-verde inline-flex items-center gap-2 px-5 py-3 rounded-xl font-bold">
              Consultar
            </a>
            <button type="button" onClick={() => navegar('/presupuesto')} className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-accion-400 text-accion-300 hover:bg-accion-400 hover:text-slate-950 font-semibold cursor-pointer">
              Calcular precio
            </button>
          </div>

          <div className="mt-6 flex items-center gap-3">
            <button type="button" aria-label="Servicio anterior" onClick={() => { setTocado(true); elegir(elegido - 1); }} className="w-10 h-10 rounded-full border border-slate-600 hover:border-white text-white flex items-center justify-center cursor-pointer">
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button type="button" aria-label="Servicio siguiente" onClick={() => { setTocado(true); elegir(elegido + 1); }} className="w-10 h-10 rounded-full border border-slate-600 hover:border-white text-white flex items-center justify-center cursor-pointer">
              <ArrowRight className="w-4 h-4" />
            </button>
            <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
              <Hand className="w-3.5 h-3.5" /> Girá la rueda o tocá un ícono
            </span>
            <button type="button" onClick={() => navegar('/servicios')} className="ml-auto text-sm font-semibold text-slate-200 underline underline-offset-4 hover:text-white cursor-pointer">
              Ver todos
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
