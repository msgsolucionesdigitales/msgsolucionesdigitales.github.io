import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Users, Globe2 } from 'lucide-react';
import { irA, navegar } from '../rutas';
import { COLABORAR_FORM } from '../data/contact';
import { RAZONES } from './inicio/Inicio';
import { COLORES_CONTRASTE } from '../data/categorias';
import { SERVICES } from './ServicesSection';

import { FOUNDERS } from '../data/equipo';
import { EquipoAreas } from './EquipoAreas';

// Se re-exportan para no cambiar los imports que ya existen.
export { FOUNDERS, AREAS_EQUIPO, equipoPorArea } from '../data/equipo';
export type { AreaEquipo, Founder } from '../data/equipo';

// Métricas: únicamente números que cualquiera puede verificar recorriendo el sitio.
// Cada una cuenta sola hasta su valor cuando aparece en pantalla, y al tocarla lleva a donde se comprueba.
interface Metrica {
  /** valor final */ hasta: number;
  /** desde dónde arranca la cuenta (por defecto 0) */ desde?: number;
  /** cómo se escribe cada valor */ escribir: (n: number) => string;
  dato: string;
  detalle: string;
  accion: string;
  ir: () => void;
}
const METRICAS: Metrica[] = [
  { hasta: 32, escribir: String, dato: 'personas en el equipo', detalle: 'Trabajando en remoto desde toda LATAM.', accion: 'Sumate al equipo', ir: () => window.open(COLABORAR_FORM, '_blank', 'noopener') },
  { hasta: SERVICES.length, escribir: String, dato: 'servicios', detalle: 'De automatización a identidad de marca.', accion: 'Ver los servicios', ir: () => navegar('/servicios') },
  { hasta: 3, escribir: String, dato: 'productos propios', detalle: 'Golondrina Automatización, Golondrina Personal y CHAJÁ.', accion: 'Ver los productos', ir: () => navegar('/productos') },
  { hasta: 5, escribir: String, dato: 'sistemas en demo', detalle: 'Para ver funcionando antes de decidir.', accion: 'Ver los proyectos', ir: () => navegar('/proyectos') },
  { hasta: 7, desde: 20, escribir: (n) => `${n}°`, dato: 'en la Challenge JAR 2026', detalle: 'XIII Jornadas Argentinas de Robótica, Rosario.', accion: 'Ver el video', ir: () => window.open('https://www.instagram.com/p/DglnOkuJHhO/', '_blank', 'noopener') },
  { hasta: 0, desde: 90, escribir: (n) => `$${n ? `${n}.000` : '0'}`, dato: 'el diagnóstico inicial', detalle: 'Primero entendemos tu problema. Sin costo.', accion: 'Pedir el diagnóstico', ir: () => irA('servicio-analisis-qa', true) },
];

/** Tarjeta de una métrica: cuenta sola al entrar en pantalla (y otra vez al pasarle por encima). */
const TarjetaMetrica: React.FC<{ m: Metrica; color: string; turno: number }> = ({ m, color, turno }) => {
  const desde = m.desde ?? 0;
  const [valor, setValor] = useState(m.hasta);
  const [contando, setContando] = useState(false);
  const caja = useRef<HTMLButtonElement>(null);
  const cuadro = useRef(0);

  const contar = React.useCallback(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    cancelAnimationFrame(cuadro.current);
    const inicio = performance.now();
    const dura = 1100;
    setContando(true);
    const paso = (ahora: number) => {
      const t = Math.min(1, (ahora - inicio) / dura);
      const suave = 1 - Math.pow(1 - t, 3);
      setValor(Math.round(desde + (m.hasta - desde) * suave));
      if (t < 1) cuadro.current = requestAnimationFrame(paso);
      else setContando(false);
    };
    cuadro.current = requestAnimationFrame(paso);
  }, [desde, m.hasta]);

  useEffect(() => {
    const el = caja.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver((e) => { if (e[0].isIntersecting) { contar(); obs.disconnect(); } }, { threshold: 0.6 });
    obs.observe(el);
    return () => { obs.disconnect(); cancelAnimationFrame(cuadro.current); };
  }, [contar]);

  // Cada tanto le toca el turno y vuelve a contar sola, sin que nadie la toque.
  useEffect(() => { if (turno > 0) contar(); }, [turno, contar]);

  return (
    <button
      ref={caja}
      type="button"
      onClick={m.ir}
      onMouseEnter={contar}
      onFocus={contar}
      aria-label={`${m.escribir(m.hasta)} ${m.dato}. ${m.accion}`}
      className="group w-full h-full text-left p-4 sm:p-5 rounded-2xl bg-slate-900/75 border border-slate-800 border-t-2 cursor-pointer transition-all duration-200 hover:-translate-y-1 hover:bg-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
      style={{ borderTopColor: color }}
    >
      <span className={`block text-3xl sm:text-4xl font-extrabold tracking-tight tabular-nums transition-transform duration-200 origin-left ${contando ? 'scale-110' : ''}`} style={{ color }}>{m.escribir(valor)}</span>
      <span className="block mt-1 text-sm sm:text-base font-bold text-white leading-snug">{m.dato}</span>
      <span className="block mt-0.5 text-xs sm:text-sm text-slate-400 leading-snug">{m.detalle}</span>
      <span className="mt-2 inline-flex items-center gap-1 text-xs sm:text-sm font-bold opacity-80 group-hover:opacity-100" style={{ color }}>
        {m.accion} <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
      </span>
    </button>
  );
};

export const AboutSection: React.FC = () => {
  // Las métricas se mueven solas: mientras están en pantalla, cada 2,6 s una vuelve a contar.
  const listaMetricas = useRef<HTMLUListElement>(null);
  const [turnoDe, setTurnoDe] = useState(-1);
  const [vuelta, setVuelta] = useState(0);
  useEffect(() => {
    const el = listaMetricas.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    let cada = 0;
    let i = -1;
    const obs = new IntersectionObserver(([e]) => {
      window.clearInterval(cada);
      if (!e.isIntersecting) return;
      cada = window.setInterval(() => {
        i = (i + 1) % METRICAS.length;
        setTurnoDe(i);
        setVuelta((v) => v + 1);
      }, 2600);
    }, { threshold: 0.3 });
    obs.observe(el);
    return () => { obs.disconnect(); window.clearInterval(cada); };
  }, []);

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
          <ul ref={listaMetricas} className="grid grid-cols-2 lg:grid-cols-3 gap-3">
            {METRICAS.map((m, i) => (
              <li key={m.dato}><TarjetaMetrica m={m} color={COLORES_CONTRASTE[i % 4]} turno={turnoDe === i ? vuelta : 0} /></li>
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
