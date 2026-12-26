'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { hrefServicio } from '../data/serviciosPaginas';
import { verServicio } from '../asistentes/eventos';
import { EVENTO_DESTINO, ultimoDestino } from '../rutas';
import { irA } from '../rutas';
import { MENSAJE_DIAGNOSTICO, abrirWhatsappWeb, whatsappLink } from '../data/contact';
import {
  Workflow,
  ShieldCheck,
  Code2,
  Check,
  ArrowRight,
  Target,
  Layers,
  MessageCircle,
  Bot,
  Globe,
  ShoppingCart,
  Megaphone,
  Compass,
  Smartphone,
  Contact,
  Palette,
} from 'lucide-react';
import { PreguntasClave } from './PreguntasClave';
import { CATEGORIAS, ORDEN_CATEGORIAS, tintaDe } from '../data/categorias';

type ServiceCategory = 'all' | 'automation' | 'software' | 'security' | 'brand' | 'design';

interface ServiceItem {
  id: string;
  icon: React.ElementType;
  badge: string;
  badgeColor: string;
  categoria: Exclude<ServiceCategory, 'all'>;
  title: string;
  description: string;
  bullets: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'analisis-qa',
    icon: Target,
    badge: 'Gratis',
    badgeColor: 'text-emerald-300',
    categoria: 'security',
    title: 'Diagnóstico inicial gratuito',
    description: 'Te escuchamos y te decimos qué conviene hacer. Sin costo.',
    bullets: [
      'Sin compromiso ni letra chica',
      'Te mostramos un prototipo antes de empezar',
    ],
  },
  {
    id: 'automatizacion',
    icon: Workflow,
    badge: 'Automatizaciones',
    badgeColor: 'text-cyan-300',
    categoria: 'automation',
    title: 'Automatizaciones',
    description: 'Lo que hacés a mano, que se haga solo.',
    bullets: [
      'Turnos, reservas y recordatorios',
      'Consultas comerciales e integración de sistemas',
      'Tareas administrativas y reportes automáticos',
    ],
  },
  {
    id: 'ciberseguridad',
    icon: ShieldCheck,
    badge: 'Ciberseguridad',
    badgeColor: 'text-violet-300',
    categoria: 'security',
    title: 'Ciberseguridad',
    description: 'Protegemos los datos de tu negocio y de tus clientes.',
    bullets: [
      'Revisión de riesgos y vulnerabilidades',
      'Accesos ordenados y seguros',
    ],
  },
  {
    id: 'software-a-medida',
    icon: Code2,
    badge: 'Software',
    badgeColor: 'text-cyan-300',
    categoria: 'software',
    title: 'Software a medida',
    description: 'El sistema que tu negocio necesita, hecho para cómo trabajás.',
    bullets: [
      'Gestión, stock, turnos o lo que haga falta',
      'Te lo mostramos funcionando antes de seguir',
    ],
  },
  {
    id: 'paginas-web',
    icon: Globe,
    badge: 'Web',
    badgeColor: 'text-sky-300',
    categoria: 'software',
    title: 'Páginas web',
    description: 'Tu web rápida, clara y lista para que te encuentren.',
    bullets: [
      'Optimizada para celular y buscadores',
      'Pensada para que el visitante te escriba',
    ],
  },
  {
    id: 'ecommerce',
    icon: ShoppingCart,
    badge: 'E-commerce',
    badgeColor: 'text-amber-300',
    categoria: 'software',
    title: 'E-commerce',
    description: 'Tu tienda online para vender las 24 horas.',
    bullets: [
      'Catálogo autoadministrable y cobros online',
      'Avisos de pedidos y stock al instante',
    ],
  },
  {
    id: 'aplicaciones-moviles',
    icon: Smartphone,
    badge: 'Apps',
    badgeColor: 'text-sky-300',
    categoria: 'software',
    title: 'Aplicaciones móviles',
    description: 'Tu negocio en el celular de tus clientes.',
    bullets: [
      'Pedidos, turnos o reservas desde el teléfono',
      'Notificaciones push directas al celular',
    ],
  },
  {
    id: 'crm',
    icon: Contact,
    badge: 'CRM',
    badgeColor: 'text-emerald-300',
    categoria: 'software',
    title: 'CRM: tus clientes en un solo lugar',
    description: 'Que no se te pase ningún cliente ni ninguna venta.',
    bullets: [
      'Ficha e historial completo de cada cliente',
      'Recordatorios de seguimiento comercial',
    ],
  },
  {
    id: 'bots-whatsapp',
    icon: MessageCircle,
    badge: 'WhatsApp',
    badgeColor: 'text-emerald-300',
    categoria: 'automation',
    title: 'Bots de WhatsApp',
    description: 'Tu WhatsApp responde solo, a toda hora.',
    bullets: [
      'Consultas, pedidos y turnos automatizados',
      'Te pasa con una persona cuando hace falta',
    ],
  },
  {
    id: 'asistentes',
    icon: Bot,
    badge: 'Asistentes',
    badgeColor: 'text-violet-300',
    categoria: 'design',
    title: 'Asistentes digitales personalizados',
    description: 'Un personaje propio que guía a tus clientes en tu web.',
    bullets: [
      'Dibujado y animado a medida de tu marca',
      'Recibe visitantes y responde preguntas frecuentes',
    ],
  },
  {
    id: 'campanas-ads',
    icon: Megaphone,
    badge: 'Campañas',
    badgeColor: 'text-rose-300',
    categoria: 'brand',
    title: 'Campañas en Meta y Google Ads',
    description: 'Que te encuentren los clientes que buscás.',
    bullets: [
      'Pauta en Instagram, Facebook y Google',
      'Informes claros de retorno y resultados',
    ],
  },
  {
    id: 'estrategia-marca',
    icon: Compass,
    badge: 'Estrategia',
    badgeColor: 'text-sky-300',
    categoria: 'brand',
    title: 'Estrategia y análisis de marca',
    description: 'Qué decir, a quién y cómo, para que tu marca venda más.',
    bullets: [
      'Análisis de tu marca y tu competencia',
      'Plan de acción para redes, web y campañas',
    ],
  },
  {
    id: 'identidad-marca',
    icon: Palette,
    badge: 'Identidad visual',
    badgeColor: 'text-amber-300',
    categoria: 'brand',
    title: 'Identidad visual',
    description: 'Cómo se ve tu marca: logo, colores y tipografías.',
    bullets: [
      'Logo, paleta cromática y sistema visual',
      'Manual de marca para usarla siempre igual',
    ],
  },
];

const FILTROS: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'Todos' },
  { id: 'security', label: 'Diagnóstico y Ciberseguridad' },
  { id: 'automation', label: 'Automatización e IA' },
  { id: 'software', label: 'Software y Web' },
  { id: 'brand', label: 'Marca y Ads' },
  { id: 'design', label: 'Asistentes digitales y Animación web' },
];

/** Área con la que se abre Servicios cuando se llega desde la portada. */
export const CLAVE_AREA_SERVICIOS = 'msg-area-servicios';
const FILTROS_VALIDOS = ['security', 'automation', 'software', 'brand', 'design'];

export const ServicesSection: React.FC = () => {
  const [filtro, setFiltro] = useState<ServiceCategory>('all');
  // Si se llega desde una de las puertas de la portada («Quiero automatizar»…), se abre ya filtrado por esa área.
  useEffect(() => {
    try {
      const area = sessionStorage.getItem(CLAVE_AREA_SERVICIOS);
      if (!area) return;
      sessionStorage.removeItem(CLAVE_AREA_SERVICIOS);
      if (FILTROS_VALIDOS.includes(area)) setFiltro(area as ServiceCategory);
    } catch { /* sin almacenamiento */ }
  }, []);
  // En la compu la sección entra en una pantalla: se ve un área por vez (sin «Todos»).
  useEffect(() => {
    const ancha = () => window.matchMedia('(min-width: 1280px)').matches;
    if (ancha()) setFiltro((f) => (f === 'all' ? ORDEN_CATEGORIAS[0] : f));
    // Si se llega pidiendo un servicio (desde la rueda o el asistente), se abre su área.
    const abrirAreaDe = (id: string) => {
      const s = SERVICES.find((x) => `servicio-${x.id}` === id);
      if (s && ancha()) setFiltro(s.categoria as ServiceCategory);
    };
    abrirAreaDe(window.location.hash.slice(1) || ultimoDestino());
    const alIr = (e: Event) => abrirAreaDe((e as CustomEvent<string>).detail);
    window.addEventListener(EVENTO_DESTINO, alIr);
    return () => window.removeEventListener(EVENTO_DESTINO, alIr);
  }, []);
  // Mismo orden que la rueda del inicio: por área (verde, celeste, amarillo, lila).
  // El diagnóstico inicial gratuito va siempre primero.
  const porArea = ORDEN_CATEGORIAS.flatMap((c) => SERVICES.filter((s) => s.categoria === c));
  const enOrden = [...porArea.filter((s) => s.id === 'analisis-qa'), ...porArea.filter((s) => s.id !== 'analisis-qa')];
  const visibles = filtro === 'all' ? enOrden : enOrden.filter((s) => s.categoria === filtro);

  return (
    <section id="servicios" className="py-6 sm:py-10 xl:py-2 bg-transparent relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10">

        {/* Cabecera */}
        <div className="max-w-3xl xl:max-w-none mb-6 xl:mb-2 xl:flex xl:items-baseline xl:gap-4">
          <div className="xl:hidden flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-cyan-400 mb-2">
            <Layers className="w-3.5 h-3.5" />
            <span>Servicios</span>
          </div>
          <h1 className="text-3xl sm:text-4xl xl:text-xl xl:shrink-0 font-extrabold text-white tracking-tight leading-tight">
            Qué podemos hacer{' '}
            por tu negocio
          </h1>
          <p className="mt-2 xl:mt-0 text-base xl:text-xs text-slate-300 leading-relaxed xl:leading-snug max-w-2xl xl:max-w-none">
            Entendemos cómo trabajás y armamos lo justo para vos. Tocá cualquier servicio para ver tiempos, alcance y cómo lo implementamos.
          </p>
        </div>

        <PreguntasClave />

        {/* Filtros de categoría */}
        <div className="flex items-center gap-1.5 sm:gap-2 max-sm:flex-wrap sm:overflow-x-auto pb-3 mb-6 xl:pb-1 xl:mb-2 no-scrollbar" role="tablist" aria-label="Filtrar servicios por área">
          {FILTROS.map((f) => {
            const activo = filtro === f.id;
            const cantidad = f.id === 'all' ? SERVICES.length : SERVICES.filter((s) => s.categoria === f.id).length;
            return (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={activo}
                onClick={() => setFiltro(f.id)}
                className={`${f.id === 'all' ? 'xl:hidden ' : ''}inline-flex items-center gap-1.5 sm:gap-2 px-2.5 py-1.5 sm:px-4 sm:py-2 xl:py-1.5 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  activo
                    ? 'bg-cyan-400 text-slate-950 font-bold shadow-md shadow-cyan-500/20'
                    : 'bg-slate-900/70 border border-slate-800 text-slate-300 hover:text-white hover:border-slate-700'
                }`}
              >
                {f.id !== 'all' && <span className="w-2.5 h-2.5 rounded-full" style={{ background: CATEGORIAS[f.id].hex }} />}
                <span>{f.label}</span>
                <span className={`font-mono text-xs tabular-nums ${activo ? 'text-slate-900' : 'text-slate-500'}`}>
                  {cantidad}
                </span>
              </button>
            );
          })}
        </div>

        {/* Grilla de servicios */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5 xl:gap-3">
          {visibles.map((service) => {
            const Icon = service.icon;
            const color = CATEGORIAS[service.categoria].hex;
            return (
              <div
                key={service.id}
                id={`servicio-${service.id}`}
                onClick={(e) => {
                  if ((e.target as Element).closest('button, a')) return;
                  verServicio(service.id);
                }}
                className="scroll-mt-28 p-6 xl:p-3 rounded-2xl bg-slate-900/80 border border-slate-800 border-t-2 hover:bg-slate-900 transition-all duration-200 flex flex-col cursor-pointer group relative"
                style={service.id === 'analisis-qa' ? { borderColor: '#FBBF24', boxShadow: '0 0 24px #FBBF2440' } : { borderTopColor: color }}
              >
                {service.id === 'analisis-qa' && <span style={{ background: '#FBBF24' }} className="absolute -top-2.5 right-4 px-2.5 py-0.5 rounded-full text-slate-950 text-[11px] font-extrabold uppercase tracking-wider">Gratis</span>}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-11 h-11 xl:w-8 xl:h-8 rounded-xl border flex items-center justify-center shrink-0" style={{ color: tintaDe(color), borderColor: `${color}66`, background: `${color}1f` }}>
                      <Icon className="w-5 h-5" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-lg xl:text-sm font-bold text-white leading-snug">{service.title}</h3>
                    </div>
                  </div>
                </div>

                <p className="mt-3 xl:mt-1.5 text-sm sm:text-base xl:text-xs text-slate-300 leading-relaxed xl:leading-snug">{service.description}</p>

                <ul className="mt-4 xl:mt-2 space-y-2 xl:space-y-1 flex-1">
                  {service.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2 xl:gap-1.5 text-sm xl:text-[11px] text-slate-400 leading-snug">
                      <Check className="w-4 h-4 shrink-0 mt-0.5" style={{ color }} />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 pt-4 xl:mt-2 xl:pt-2 border-t border-slate-800 flex flex-wrap gap-2 xl:gap-1.5 xl:[&>*]:!px-2 xl:[&>*]:!py-1.5 xl:[&>*]:!text-[11px]">
                  {service.id === 'robotica-a-medida' && (
                    <button
                      type="button"
                      onClick={() => irA('robotica-3d')}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-cyan-400/10 border border-cyan-400/40 text-cyan-300 text-xs sm:text-sm font-semibold cursor-pointer hover:bg-cyan-400/20 whitespace-nowrap"
                    >
                      Diseñá tu robot <ArrowRight className="w-4 h-4" />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => verServicio(service.id)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-cyan-400 text-slate-950 text-xs sm:text-sm font-bold cursor-pointer hover:bg-cyan-300 whitespace-nowrap"
                  >
                    Qué ofrecemos <ArrowRight className="w-4 h-4" />
                  </button>
                  {/* Enlace real a la página propia del servicio: es el que siguen los buscadores. */}
                  <Link
                    href={hrefServicio(service.id)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900/70 border border-slate-700 text-white text-xs sm:text-sm font-semibold hover:border-cyan-500/50 whitespace-nowrap"
                  >
                    Ver página
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Banner Inferior */}
        <div className="mt-12 xl:mt-2.5 p-6 sm:p-8 xl:px-4 xl:py-2 rounded-2xl bg-gradient-to-r from-slate-900/90 via-slate-900/75 to-cyan-950/35 border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1">
            <h4 className="text-lg sm:text-xl xl:text-sm font-bold text-white">
              ¿Tenés un cuello de botella o proyecto en mente?
            </h4>
            <p className="text-sm text-slate-300">
              Contanos tu caso y te decimos cómo lo resolveríamos en una reunión sin costo.
            </p>
          </div>
          <button
            type="button"
            onClick={() => abrirWhatsappWeb(MENSAJE_DIAGNOSTICO)}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl boton-ambar font-bold text-sm xl:text-xs xl:!py-2 transition-all cursor-pointer sm:shrink-0 group max-sm:w-full text-center"
          >
            <span>Agendar diagnóstico inicial gratuito</span>
            <ArrowRight className="w-4 h-4 text-slate-950 transition-transform" />
          </button>
        </div>

      </div>
    </section>
  );
};
