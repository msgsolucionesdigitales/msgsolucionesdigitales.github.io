'use client';

import { elegirContacto } from '../panelContacto';
import React, { useEffect, useState } from 'react';
import { propsVideo } from '../videos';
import { irA } from '../rutas';
import { consultarPor } from '../consulta';
import {
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Clock,
  ExternalLink,
  MessageSquare,
  ShoppingCart,
  Store,
  CalendarCheck,
  DoorOpen,
} from 'lucide-react';

export interface ProjectStep {
  numero: string;
  titulo: string;
  descripcion: string;
  icon: React.ElementType;
  badgeClass: string;
  cardClass: string;
}

export interface ProjectCase {
  id: string;
  category: string;
  title: string;
  highlightNumber: string;
  highlightText: string;
  icon: React.ElementType;
  badgeColor: string;
  demoUrl?: string;
  productoAnchor: string;
  features: string[];
  pasos: ProjectStep[];
  video?: { src: string; poster: string };
}

export const PROJECTS_DATA: ProjectCase[] = [
  {
    id: 'mostrador',
    category: 'Chatbot con IA',
    title: 'Mostrador · Atención comercial 24/7 con datos reales',
    highlightNumber: 'Atención continua',
    highlightText: 'Responde horarios, precios y envíos con información verificada del negocio y deriva a una persona cuando hace falta.',
    icon: MessageSquare,
    badgeColor: 'text-violet-300 border-violet-500/30 bg-violet-500/10',
    productoAnchor: 'mostrador-demo',
    video: { src: '/proyectos/demo-mostrador.mp4', poster: '/proyectos/demo-mostrador.jpg' },
    features: [
      'Panel editable para cargar catálogo, precios y tono de respuesta.',
      'Widget instalable en cualquier web con una sola línea de código.',
      'Solo responde con información cargada, evitando respuestas inventadas.',
    ],
    pasos: [],
  },
  {
    id: 'punto-de-venta',
    category: 'Comercio y Caja',
    title: 'Punto de venta con Golondrina Automatización',
    highlightNumber: 'Control por sucursal',
    highlightText: 'Caja, ventas, control de stock y reportes diarios integrados con comandos en lenguaje natural.',
    icon: ShoppingCart,
    badgeColor: 'text-cyan-300 border-cyan-500/30 bg-cyan-500/10',
    productoAnchor: 'punto-de-venta-demo',
    features: [
      'Facturación ágil de mostrador con arqueo de caja y medios de pago.',
      'Descuento automático de stock y alertas de reposición por WhatsApp.',
      'Golondrina integrada para consultar ventas o cierres sin navegar menús.',
    ],
    pasos: [],
    video: { src: '/proyectos/demo-retailpos-golondrina.mp4?v=11', poster: '/proyectos/demo-retailpos-golondrina.jpg?v=8' },
  },
  {
    id: 'gestion-comercial',
    category: 'Gestión Integral',
    title: 'Gestión comercial y cuentas corrientes',
    highlightNumber: 'Todo en un lugar',
    highlightText: 'Centraliza ventas, productos, cuentas corrientes de clientes y reportes operativos en tiempo real.',
    icon: Store,
    badgeColor: 'text-emerald-300 border-emerald-500/30 bg-emerald-500/10',
    productoAnchor: 'gestion-comercial-demo',
    features: [
      'Seguimiento claro de saldos, cobranzas y comprobantes pendientes.',
      'Búsqueda instantánea de artículos y actualización masiva de listas.',
      'Consultas directas a Golondrina para saber quién debe o abrir caja.',
    ],
    pasos: [],
    video: { src: '/proyectos/demo-nexopos-golondrina.mp4?v=11', poster: '/proyectos/demo-nexopos-golondrina.jpg?v=8' },
  },
  {
    id: 'reservas-canchas',
    category: 'Turnos y Reservas',
    title: 'Reservas de canchas y agenda autónoma',
    highlightNumber: 'Autogestión de turnos',
    highlightText: 'Los clientes ven disponibilidad real, eligen horario y reservan solos sin mensajes repetidos.',
    icon: CalendarCheck,
    badgeColor: 'text-sky-300 border-sky-500/30 bg-sky-500/10',
    productoAnchor: 'reservas-canchas-demo',
    features: [
      'Grilla clara por cancha, día y franja horaria sin superposiciones.',
      'Asistente que recuerda preferencias frecuentes y sugiere horarios libres.',
      'Confirmación inmediata y panel simple para encargados del complejo.',
    ],
    pasos: [],
    video: { src: '/proyectos/demo-andro-golondrina.mp4?v=11', poster: '/proyectos/demo-andro-golondrina.jpg?v=8' },
  },
  {
    id: 'catalogo-aberturas',
    category: 'Catálogo Digital',
    title: 'Catálogo de aberturas con consulta por WhatsApp',
    highlightNumber: 'Pedidos con medidas exactas',
    highlightText: 'Exposición online con fotos, medidas, stock y envío directo del pedido al WhatsApp de ventas.',
    icon: DoorOpen,
    badgeColor: 'text-amber-300 border-amber-500/30 bg-amber-500/10',
    productoAnchor: 'catalogo-aberturas-demo',
    features: [
      'Filtros rápidos por material, medidas estándar y disponibilidad.',
      'Asistente integrado para orientar al cliente según su obra.',
      'Botón de consulta directa con detalle técnico listo para cotizar.',
    ],
    pasos: [],
    video: { src: '/proyectos/demo-catalogo-golondrina.mp4?v=11', poster: '/proyectos/demo-catalogo-golondrina.jpg?v=8' },
  },
];

export const PortfolioSection: React.FC = () => {
  const [verPasos, setVerPasos] = useState(false);
  const [selectedProjectId, setSelectedProjectId] = useState<string>(PROJECTS_DATA[0].id);

  // El menú superior puede seleccionar un proyecto directamente.
  useEffect(() => {
    const onSeleccionar = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      if (PROJECTS_DATA.some((p) => p.id === id)) setSelectedProjectId(id);
    };
    window.addEventListener('seleccionar-proyecto', onSeleccionar);
    return () => window.removeEventListener('seleccionar-proyecto', onSeleccionar);
  }, []);

  const activeProject = PROJECTS_DATA.find((p) => p.id === selectedProjectId) || PROJECTS_DATA[0];
  const ActiveIcon = activeProject.icon;

  return (
    <section id="proyectos" className="py-2 sm:py-6 lg:py-2 bg-transparent border-t border-slate-800/50 relative overflow-hidden">
      <div className="absolute top-1/4 -right-10 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-violet-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        {/* Cabecera */}
        <div className="max-w-3xl lg:max-w-none mb-2 sm:mb-3 lg:flex lg:items-baseline lg:gap-4 lg:flex-wrap">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-cyan-400 mb-1 lg:mb-0 max-sm:text-[10px]">
            <Sparkles className="w-3.5 h-3.5 shrink-0" />
            <span>Sistemas que ofrecemos</span>
          </div>
          <h1 className="text-xl sm:text-4xl lg:text-2xl font-extrabold text-white tracking-tight leading-tight">
            Sistemas para tu negocio
          </h1>
          <p className="mt-0.5 sm:mt-2 lg:mt-0 text-[10.5px] sm:text-base lg:text-sm text-slate-300 leading-tight sm:leading-relaxed lg:basis-full">
            Sistemas que reemplazan planillas y tareas manuales, y que adaptamos a cada negocio. Elegí un rubro para ver qué resuelve; los videos usan datos ficticios.
          </p>
        </div>

        {/* Selector horizontal en una sola línea por botón */}
        <div className="max-sm:grid max-sm:grid-cols-3 sm:flex items-center gap-2 sm:overflow-x-auto no-scrollbar max-sm:gap-1 pb-1.5 sm:pb-2 mb-2 sm:mb-3 lg:mb-2" role="tablist" aria-label="Elegí un sistema para ver el video">
          {PROJECTS_DATA.map((p) => {
            const Icon = p.icon;
            const isSelected = p.id === activeProject.id;
            return (
              <button
                key={p.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setSelectedProjectId(p.id);
                  setVerPasos(false);
                }}
                className={`inline-flex items-center max-sm:justify-center gap-1 sm:gap-2 px-1 py-1 sm:px-4 sm:py-2.5 lg:py-1.5 rounded-lg sm:rounded-xl border text-[10px] sm:text-sm max-sm:[&>svg]:hidden max-sm:whitespace-normal max-sm:text-center max-sm:leading-tight font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isSelected
                    ? 'bg-cyan-500/15 border-cyan-400/70 text-white shadow-sm shadow-cyan-500/10'
                    : 'bg-slate-900/75 border-slate-800 text-slate-300 hover:text-white hover:border-slate-600'
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${isSelected ? 'text-cyan-300' : 'text-slate-400'}`} />
                <span>{p.category}</span>
              </button>
            );
          })}
        </div>

        {/* Tarjeta destacada con video inline */}
        <div className="p-2.5 sm:p-7 lg:p-4 rounded-2xl bg-gradient-to-br from-slate-900/95 via-slate-900/75 to-slate-950 border border-slate-800 shadow-2xl backdrop-blur-md">
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-1.5 sm:gap-4 pb-2 sm:pb-3 lg:pb-2.5 border-b border-slate-800/80">
            <div className="flex items-start gap-4">
              <div className="hidden sm:flex w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 items-center justify-center text-cyan-400 shrink-0">
                <ActiveIcon className="w-6 h-6" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-3 mb-0.5 sm:mb-1.5">
                  <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-cyan-400 font-semibold">
                    {activeProject.category}
                  </span>
                  {activeProject.demoUrl && (
                    <a
                      href={activeProject.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-emerald-500/15 border border-emerald-500/40 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/25 transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Probar sistema online</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
                <h2 className="text-sm sm:text-2xl lg:text-lg font-extrabold text-white leading-tight sm:leading-snug">
                  {activeProject.title}
                </h2>
              </div>
            </div>

            <p className="flex items-start gap-1.5 sm:gap-2 text-[10.5px] sm:text-sm lg:text-xs text-slate-300 leading-tight sm:leading-snug lg:max-w-sm">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
              <span>
                <strong className="text-white">{activeProject.highlightNumber}:</strong> {activeProject.highlightText}
              </span>
            </p>
          </div>

          <div className={`mt-2 sm:mt-3 grid grid-cols-1 gap-2 sm:gap-3 lg:gap-5 items-start ${activeProject.video ? 'lg:grid-cols-[1.45fr_1fr]' : ''}`}>
            {activeProject.video && (
              <figure>
                <video
                  key={activeProject.video.src}
                  src={activeProject.video.src}
                  poster={activeProject.video.poster}
                  {...propsVideo}
                  className="w-full aspect-[16/10] max-sm:aspect-[5/2] lg:w-auto lg:h-[calc(100dvh-420px)] xl:h-[calc(100dvh-470px)] lg:min-h-[180px] lg:max-h-[420px] lg:mx-auto rounded-2xl border border-slate-700/80 bg-slate-950 shadow-2xl shadow-cyan-500/10"
                >
                  Tu navegador no puede reproducir el video.
                </video>
                <figcaption className="mt-0.5 sm:mt-1 text-center text-[10px] sm:text-xs text-slate-400 leading-tight">
                  Recorrido grabado del sistema funcionando con datos ficticios.
                </figcaption>
              </figure>
            )}

            <div className="flex flex-col justify-between h-full space-y-2 sm:space-y-3">
              <div className="p-2 sm:p-5 lg:p-3.5 rounded-xl sm:rounded-2xl bg-slate-950/75 border border-slate-800/90 space-y-1 sm:space-y-2">
                <div className="text-[10px] sm:text-xs font-mono uppercase tracking-[0.14em] text-cyan-400 font-semibold">
                  Qué resuelve en el día a día
                </div>
                <ul className="space-y-0.5 sm:space-y-1.5 text-[10.5px] sm:text-sm lg:text-[13px] text-slate-200 leading-tight sm:leading-snug">
                  {activeProject.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={() => elegirContacto({ titulo: `Consultar por: ${activeProject.title}`, mensaje: `Hola MSG Soluciones Digitales, quiero consultar por el sistema "${activeProject.title}" para mi negocio. Les cuento: `, tema: `proyecto-${activeProject.id}` })}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-bold text-xs transition-colors cursor-pointer"
                >
                  <span>Consultar por este sistema</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {activeProject.pasos.length > 0 && (
            <>
              <button
                type="button"
                onClick={() => setVerPasos((v) => !v)}
                aria-expanded={verPasos}
                className="mt-3 w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-slate-950/70 border border-slate-700 text-sm font-semibold text-cyan-300 hover:border-cyan-500/50 cursor-pointer"
              >
                {verPasos ? 'Ocultar cómo lo resolvimos' : `Ver cómo lo resolvimos (${activeProject.pasos.length} pasos)`}
              </button>
              {verPasos && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-6">
                  {activeProject.pasos.map((paso) => {
                    const PasoIcon = paso.icon;
                    return (
                      <div key={paso.numero} className={`p-6 rounded-2xl border flex flex-col justify-between ${paso.cardClass}`}>
                        <div className={`flex items-center gap-2 text-xs font-mono mb-3 ${paso.badgeClass}`}>
                          <PasoIcon className="w-4 h-4 shrink-0" />
                          <span className="font-bold uppercase tracking-wider">
                            {paso.numero}. {paso.titulo}
                          </span>
                        </div>
                        <p className="text-sm text-slate-300 leading-relaxed">{paso.descripcion}</p>
                      </div>
                    );
                  })}
                </div>
              )}
            </>
          )}

          <div className="flex mt-1.5 sm:mt-2 pt-1 sm:pt-1.5 border-t border-slate-800/80 max-sm:text-[10px] flex-row sm:items-center justify-between gap-2 text-xs text-slate-400">
            <div className="flex items-center gap-2 font-mono">
              <Clock className="w-4 h-4 text-cyan-400 shrink-0" />
              <span>Desarrollados y probados con control de calidad desde Rosario</span>
            </div>
            <span className="font-mono tabular-nums text-slate-500">
              {PROJECTS_DATA.findIndex((p) => p.id === activeProject.id) + 1} / {PROJECTS_DATA.length} sistemas
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
