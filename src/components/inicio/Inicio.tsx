'use client';

import { EscenarioAsistentes } from '../../asistentes/AsistentesPorFuncion';
import { GolondrinaConfigurable } from '../../asistentes/GolondrinaConfigurable';
import { Logo3D } from './Logo3D';
import { RuedaServicios } from './RuedaServicios';
import { COLORES_CONTRASTE } from '../../data/categorias';
import React from 'react';
import { Carrusel } from './Carrusel';
import {
  ArrowRight, BookOpen, Target, Globe, Globe2, Palette, ShoppingCart, Megaphone, Compass, Search, Eye, MapPin, Package, KeyRound, CreditCard, Smile, Headset, Unlock, Smartphone, Contact, ExternalLink, Flag, Instagram, Linkedin, Workflow, Bot, ShieldCheck, Code2, Cpu, MessageCircle, Mail, Layers, Lock, Boxes, FolderKanban, Calculator, ChevronRight, Camera,
  MessageSquare, Users, Play,
} from 'lucide-react';
import { ChajaLogo, GolondrinaLogo } from '../LogosProductos';
import { abrirFormularioRobotica } from '../FormularioRobotica';
import { TecnorosLogo } from '../TecnorosLogo';
import { EquipoAreas } from '../EquipoAreas';
import { irA, navegar } from '../../rutas';
import { consultarPor } from '../../consulta';
import { elegirEquipo3D, type Equipo3D } from '../../equipo3d';
import { CLAVE_AREA_SERVICIOS } from '../ServicesSection';
import { MENSAJE_DIAGNOSTICO, abrirWhatsappWeb, whatsappLink, ventasMailto, VENTAS_EMAIL, COLABORAR_FORM } from '../../data/contact';
import type { Ruta } from '../../rutas';

// Inicio corto: cada bloque dice una sola cosa y tiene un botón que lleva al detalle.
// Lo pesado (simuladores, 3D, presupuestador, tecnologías) vive en su propia página.

const Titulo: React.FC<{ chip: string; titulo: string; bajada?: React.ReactNode }> = ({ chip, titulo, bajada }) => (
  <div className="mb-6 sm:mb-8">
    <span className="text-xs font-mono uppercase tracking-[0.18em] text-cyan-400">{chip}</span>
    <h2 className="mt-1.5 text-2xl sm:text-4xl font-extrabold text-white tracking-tight">{titulo}</h2>
    {bajada && <p className="mt-2 text-sm sm:text-base text-slate-400 max-w-2xl">{bajada}</p>}
  </div>
);

const VerMas: React.FC<{ onClick: () => void; children: React.ReactNode }> = ({ onClick, children }) => (
  <button
    type="button"
    onClick={onClick}
    className="mt-5 py-1 inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-300 hover:text-cyan-200 cursor-pointer group"
  >
    {children}
    <ArrowRight className="w-4 h-4 transition-transform" />
  </button>
);

/* ── 1. Hero ───────────────────────────────────────────────────────────── */
// La frase de marca, dos formas de seguir (escribirnos o ver servicios) y los dos productos propios a la vista.
// Golondrina y CHAJÁ dentro de la portada: se ven apenas se entra, como parte de la marca.
const AVES_HERO: { Logo: React.ElementType; nombre: string; linea: string; ir: string }[] = [
  { Logo: GolondrinaLogo, nombre: 'Golondrina', linea: 'Te avisa a tiempo', ir: 'producto-golondrina-automatizacion' },
  { Logo: ChajaLogo, nombre: 'CHAJÁ', linea: 'Cuida tus sistemas', ir: 'producto-colibri-micro-hub' },
];
// Las tres puertas de la portada: cada una abre Servicios ya filtrado por esa área.
const PUERTAS: { icono: React.ElementType; texto: string; area: string }[] = [
  { icono: Code2, texto: 'Un sistema o una web', area: 'software' },
  { icono: Workflow, texto: 'Automatizar tareas', area: 'automation' },
  { icono: ShieldCheck, texto: 'Proteger mi negocio', area: 'security' },
];
const AvesHero: React.FC = () => (
  <div id="aves-inicio" className="max-lg:col-span-2 mt-3 max-w-2xl rounded-2xl border border-slate-800 bg-slate-900/80 px-3 py-2.5 sm:px-4 sm:py-3">
    <p className="text-[10px] sm:text-xs font-mono uppercase tracking-[0.14em] text-cyan-400 font-semibold text-center">Productos propios de MSG Soluciones Digitales</p>
    <ul className="mt-1 grid grid-cols-2 gap-3">
      {AVES_HERO.map(({ Logo, nombre, linea, ir }) => (
        <li key={nombre} className="flex flex-col items-center text-center">
          <div className="h-[4.5rem] sm:h-24 flex items-center justify-center">
            <Logo className="w-[4.5rem] h-[4.5rem] sm:w-24 sm:h-24" />
          </div>
          <button type="button" onClick={() => irA(ir, true)} className="nombre-ave inline-flex items-center gap-1 text-sm sm:text-base font-extrabold text-white hover:text-cyan-300 cursor-pointer">
            {nombre} <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
          <span className="text-[11px] sm:text-xs text-slate-400 leading-tight">{linea}</span>
        </li>
      ))}
    </ul>
    <p className="mt-2 text-[11px] sm:text-xs text-slate-300 text-center leading-snug">
      Golondrina, Chajá y Marcio son dibujos hechos a mano y después digitalizados. <b className="text-white">Hacé clic en cada uno para ver su animación.</b> Si querés uno para tu marca, elegís el asistente que te guste y lo animamos a tu gusto.
    </p>
  </div>
);

export const HeroCorto: React.FC = () => (
  <section id="inicio" className="relative pt-[76px] pb-6 sm:pt-[92px] sm:pb-8 overflow-hidden">
    {/* En el celular el logo va a la derecha del título, igual que en la notebook: los bloques de texto pasan a ser
        celdas de la misma grilla (max-lg:contents) y el logo ocupa la segunda columna de la fila del título. */}
    <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-[minmax(0,1fr)_36%] sm:grid-cols-[minmax(0,1fr)_40%] gap-x-2 lg:gap-8 lg:grid-cols-[1.12fr_1fr] items-center">
      <div className="min-w-0 max-lg:contents">
        <p className="max-lg:col-span-2 max-lg:justify-self-start inline-flex items-center gap-1.5 mb-3 px-3 py-1 rounded-full border border-accion-400/50 bg-accion-400/10 text-accion-300 text-[11px] min-[380px]:text-xs sm:text-sm font-bold whitespace-nowrap">
          <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" /> Para PyMEs e industrias · desde toda LATAM
        </p>
        <h1 className="text-[1.75rem] min-[400px]:text-[2rem] sm:text-4xl lg:text-[1.9rem] xl:text-[2.4rem] font-bold tracking-tight text-white leading-[1.1] lg:whitespace-nowrap">
          Todo gran proyecto<br />empieza con un <span className="whitespace-nowrap">mensaje<span className="inline-block w-[0.6em] h-[0.16em] ml-[0.12em] rounded-sm bg-[#3B7BFF] align-baseline" aria-hidden="true" /></span>
        </h1>
        <p className="max-lg:col-span-2 mt-3 font-mono text-[12.5px] min-[380px]:text-sm sm:text-xl text-white underline underline-offset-[6px] decoration-white/60 whitespace-nowrap">&gt; escribinos y lo convertimos en software</p>
        {/* Tres puertas según lo que busca cada visitante, y el botón para escribirnos. */}
        <div className="max-lg:col-span-2 mt-5 sm:mt-4 max-w-2xl">
          <p className="text-[11px] sm:text-xs font-mono uppercase tracking-[0.16em] text-slate-400">¿Qué necesitás?</p>
          <div className="mt-1.5 grid grid-cols-3 sm:grid-cols-[repeat(3,minmax(0,1fr))_auto] gap-1.5 sm:gap-2">
            {PUERTAS.map(({ icono: Icono, texto, area }) => (
              <button
                key={area}
                type="button"
                onClick={() => { try { sessionStorage.setItem(CLAVE_AREA_SERVICIOS, area); } catch { /* sin almacenamiento */ } navegar('/servicios'); }}
                className="flex flex-col sm:flex-row items-center gap-1 sm:gap-2 px-1.5 py-1.5 sm:px-3 sm:py-2.5 rounded-xl bg-slate-900/70 border border-slate-700 hover:border-cyan-400/60 text-white text-[11px] min-[380px]:text-xs sm:text-[13px] font-semibold leading-tight text-center sm:text-left cursor-pointer"
              >
                <Icono className="w-4 h-4 shrink-0 text-cyan-300" aria-hidden="true" />
                <span>{texto}</span>
              </button>
            ))}
            <a
              href={whatsappLink('Hola MSG Soluciones Digitales, tengo un proyecto y quiero contarles: ')}
              target="_blank"
              rel="noopener noreferrer"
              className="max-sm:col-span-3 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-accion-400 hover:bg-accion-300 text-slate-950 font-extrabold transition-colors whitespace-nowrap"
            >
              Escribinos <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
        {/* Los dos productos propios, a la vista apenas se entra */}
        <AvesHero />
      </div>
      <Logo3D className="max-lg:col-start-2 max-lg:row-start-2 h-[120px] sm:h-[240px] lg:h-[min(420px,calc(100dvh-170px))]" />
    </div>
  </section>
);

/* ── JAR 2026: participación (evento finalizado) ───────────────────────── */
export const JarDestacado: React.FC = () => (
  <section id="jar-2026" className="scroll-mt-24 px-5 sm:px-8 lg:px-12">
    <div className="max-w-7xl mx-auto relative overflow-hidden rounded-3xl border border-violet-400/40 bg-gradient-to-br from-violet-950/60 via-slate-900 to-cyan-950/40 p-5 sm:p-8 lg:p-10 shadow-2xl">
      <div className="relative flex flex-col lg:flex-row lg:items-center gap-5 lg:gap-10">
        <span className="hidden sm:flex w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-violet-500/20 border border-violet-400/50 items-center justify-center text-violet-200 shrink-0">
          <Flag className="w-7 h-7 sm:w-8 sm:h-8" />
        </span>
        <div className="flex-1 min-w-0">
          <span className="text-xs font-mono uppercase tracking-[0.18em] text-violet-300">
            Challenge JAR 2026 · Rosario · 3 al 6 de noviembre de 2026
          </span>
          <h2 className="mt-1.5 text-xl sm:text-3xl font-extrabold text-white leading-tight">
            Participamos con nuestro robot autónomo
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-300 max-w-2xl">
            Lo diseñamos y programamos en Rosario y terminamos 7°. Ya estamos pensando en la próxima edición.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2.5 shrink-0">
          <a
            href="https://airclub-udesa.github.io/jar_site/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-violet-400 text-slate-950 font-bold hover:bg-violet-300"
          >
            Sobre el torneo <ExternalLink className="w-4 h-4" />
          </a>
          <a
            href="https://www.instagram.com/p/DfXMB7vG_RP/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-950/60 border border-violet-400/40 text-violet-100 font-semibold hover:border-violet-300"
          >
            <Instagram className="w-4 h-4" /> Ver el recorrido
          </a>
        </div>
      </div>
    </div>
  </section>
);

/* ── 2. Qué hacemos ────────────────────────────────────────────────────── */
export const SERVICIOS: { icon: React.ElementType; titulo: string; linea: string; ir: string }[] = [
  { icon: Search, titulo: 'Diagnóstico inicial gratuito', linea: 'Miramos tu negocio y te decimos qué conviene hacer primero. Sin costo.', ir: 'servicio-analisis-qa' },
  { icon: Workflow, titulo: 'Automatizaciones', linea: 'Turnos, consultas y tareas administrativas: lo que hacés a mano, que se haga solo.', ir: 'servicio-automatizacion' },
  { icon: MessageCircle, titulo: 'Bots de WhatsApp', linea: 'Responde consultas y toma pedidos a toda hora, con el tono de tu negocio.', ir: 'servicio-bots-whatsapp' },
  { icon: Lock, titulo: 'Ciberseguridad', linea: 'Protegemos tus datos, cuentas y equipos antes de que pase algo.', ir: 'servicio-ciberseguridad' },
  { icon: Code2, titulo: 'Software a medida', linea: 'Sistemas hechos para cómo trabajás vos, no al revés.', ir: 'servicio-software-a-medida' },
  { icon: Bot, titulo: 'Asistentes', linea: 'Un personaje animado que recibe y guía a tus clientes en tu web.', ir: 'servicio-asistentes' },
  { icon: Globe, titulo: 'Páginas web', linea: 'Tu web rápida, clara y pensada para que te escriban.', ir: 'servicio-paginas-web' },
  { icon: ShoppingCart, titulo: 'E-commerce', linea: 'Tu tienda online con pagos y stock, abierta las 24 horas.', ir: 'servicio-ecommerce' },
  { icon: Smartphone, titulo: 'Apps móviles', linea: 'Tu negocio en el celular de tus clientes.', ir: 'servicio-aplicaciones-moviles' },
  { icon: Contact, titulo: 'CRM', linea: 'Todos tus clientes, consultas y ventas en un solo lugar.', ir: 'servicio-crm' },
  { icon: Megaphone, titulo: 'Campañas en Meta y Google Ads', linea: 'Anuncios que llegan a quien ya está buscando lo que vendés.', ir: 'servicio-campanas-ads' },
  { icon: Compass, titulo: 'Estrategia de marca', linea: 'Qué decir, a quién y cómo, para que te elijan.', ir: 'servicio-estrategia-marca' },
  { icon: Palette, titulo: 'Identidad visual', linea: 'Logo, colores y estilo para que te reconozcan al toque.', ir: 'servicio-identidad-marca' },
];

const OCULTA_HASTA_INTERACTUAR =
  'transition-all duration-200 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:translate-y-1 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]: [@media(hover:hover)]:group-focus-visible:opacity-100 [@media(hover:hover)]:group-focus-visible:translate-y-0';

export const QueHacemos: React.FC = () => (
  <section id="que-hacemos" className="py-12 sm:py-16 border-t border-slate-800 scroll-mt-20">
    <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
      <div className="relative overflow-hidden rounded-3xl border border-slate-800 bg-[#071426]/90 px-5 py-7 sm:px-8 sm:py-9 shadow-2xl">
        <p className="text-xs font-mono uppercase tracking-[0.18em] text-amber-300">Qué hacemos</p>
        <h2 className="mt-2 mb-5 text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-tight">Girá la rueda y encontrá lo que necesita tu negocio</h2>
        <RuedaServicios />
      </div>
    </div>
  </section>
);

/* ── Por qué elegirnos ─────────────────────────────────────────────── */
export const RAZONES: { icon: React.ElementType; titulo: string; linea: string }[] = [
  { icon: Search, titulo: 'Diagnóstico inicial gratuito', linea: 'Primero entendemos tu problema. Recién después hablamos de precio.' },
  { icon: Eye, titulo: 'Lo ves antes de pagarlo', linea: 'Armamos un prototipo y no seguimos hasta que lo aprobás.' },
  { icon: KeyRound, titulo: 'Lo que hacemos es tuyo', linea: 'Pagado, el desarrollo a medida y tus datos son tuyos.' },
  { icon: CreditCard, titulo: 'Facilidades de pago', linea: 'Te damos facilidades para que pagar no sea un problema.' },
  { icon: Smile, titulo: 'No necesitás saber de tecnología', linea: 'Te explicamos todo en simple y lo dejamos andando.' },
  { icon: Headset, titulo: 'Soporte técnico todo el tiempo', linea: 'Te acompañamos antes, durante y después de la entrega.' },
  { icon: Unlock, titulo: 'Sin permanencia', linea: 'Los abonos mensuales se dan de baja cuando quieras.' },
  { icon: Calculator, titulo: 'Precios claros', linea: 'Precios de referencia y combos publicados. Sin sorpresas.' },
];

export const PorQueElegirnos: React.FC = () => (
  <section id="por-que-elegirnos" className="py-14 sm:py-20 border-t border-slate-800 scroll-mt-20">
    <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
      <Titulo chip="Por qué elegirnos" titulo="Lo que nos hace distintos" />
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
        {RAZONES.map(({ icon: Icon, titulo, linea }, i) => (
          <li key={titulo} {...(i === 0 ? { role: 'link', tabIndex: 0, title: 'Pedir el diagnóstico inicial gratuito por WhatsApp', onClick: () => abrirWhatsappWeb(MENSAJE_DIAGNOSTICO), onKeyDown: (e: React.KeyboardEvent) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); abrirWhatsappWeb(MENSAJE_DIAGNOSTICO); } } } : {})} className={`${i === 0 ? 'cursor-pointer ' : ''}relative flex sm:flex-col items-start gap-4 p-5 rounded-2xl bg-slate-900/75 border transition-all duration-200 ${i === 0 ? 'border-amber-400 shadow-[0_0_24px_rgb(251_191_36/0.25)]' : 'border-slate-800 hover:border-slate-500'}`}>
            {i === 0 && <span className="absolute -top-2.5 right-4 px-2.5 py-0.5 rounded-full bg-amber-400 text-slate-950 text-[11px] font-extrabold uppercase tracking-wider">Gratis</span>}
            <span className="w-11 h-11 rounded-xl border flex items-center justify-center shrink-0" style={{ color: i === 0 ? '#FBBF24' : COLORES_CONTRASTE[i % COLORES_CONTRASTE.length], borderColor: `${i === 0 ? '#FBBF24' : COLORES_CONTRASTE[i % COLORES_CONTRASTE.length]}66`, background: `${i === 0 ? '#FBBF24' : COLORES_CONTRASTE[i % COLORES_CONTRASTE.length]}1f` }}>
              <Icon className="w-5 h-5" />
            </span>
            <span>
              <span className="block text-base sm:text-lg font-bold text-white leading-snug">{titulo}</span>
              <span className="block mt-1 text-sm text-slate-400 leading-relaxed">{linea}</span>
            </span>
          </li>
        ))}
      </ul>
      <VerMas onClick={() => navegar('/presupuesto', 'combos')}>Ver combos con precio</VerMas>
    </div>
  </section>
);

/* ── 3. Productos (carrusel en celular, 4 columnas parejas en compu) ───── */
const PRODUCTOS_CORTOS: { logo: React.ElementType; nombre: string; linea: string; boton: string; ir: string; equipo?: Equipo3D; estado: string; acento: string }[] = [
  { logo: GolondrinaLogo, nombre: 'Golondrina Automatización', linea: 'Vigila tus máquinas y te avisa por WhatsApp si algo falla. Lo resolvés con 1 clic. También instalamos los sensores.', boton: 'Verlo en 3D', ir: 'hardware-studio-3d', equipo: 'golondrina', estado: 'Disponible', acento: 'text-emerald-300' },
  { logo: GolondrinaLogo, nombre: 'Golondrina Personal', linea: 'Le escribís qué avisarte. Conectás tus apps sin aprender nada.', boton: 'Probar la demo', ir: 'golondrina-personal-demo', estado: 'Disponible', acento: 'text-emerald-300' },
  { logo: ChajaLogo, nombre: 'CHAJÁ', linea: 'Protege tus sistemas y automatiza tus procesos. Un equipo chiquito que te avisa si algo cambia.', boton: 'Verlo en 3D', ir: 'hardware-studio-3d', equipo: 'colibri', estado: 'A demanda', acento: 'text-cyan-300' },
];

export const ProductosInicio: React.FC = () => (
  <section id="productos-inicio" className="py-14 sm:py-20 border-t border-slate-800 scroll-mt-20">
    <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
      <Titulo chip="Productos propios" titulo="Nuestros productos" bajada={<><span className="lg:hidden">Deslizá para ver cada uno y probalo.</span><span className="hidden lg:inline">Elegí uno y probalo en vivo.</span></>} />
    </div>
    <div className="max-w-7xl mx-auto lg:px-12">
      <ul className="flex lg:grid lg:grid-cols-3 gap-4 overflow-x-auto lg:overflow-visible snap-x snap-mandatory px-5 sm:px-8 lg:px-0 scroll-px-5 sm:scroll-px-8 lg:scroll-px-0 pb-3 no-scrollbar">
        {PRODUCTOS_CORTOS.map(({ logo: Logo, nombre, linea, boton, ir, equipo, estado, acento }) => (
          <li key={nombre} className="snap-start shrink-0 w-[82%] sm:w-[46%] lg:w-auto">
            <div className="h-full p-5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-cyan-400/40 transition-colors flex flex-col">
              <div className="flex items-center justify-between gap-2">
                <span className="w-11 h-11 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center text-cyan-300">
                  <Logo className="w-9 h-8" />
                </span>
                <span className={`text-xs font-mono font-semibold ${acento}`}>{estado}</span>
              </div>
              <h3 className="mt-4 text-lg font-extrabold text-white leading-snug">{nombre}</h3>
              <p className="mt-1.5 text-sm text-slate-400 leading-relaxed flex-1">{linea}</p>
              <button
                type="button"
                onClick={() => { if (equipo) elegirEquipo3D(equipo); irA(ir, true); }}
                className="mt-5 w-full h-11 inline-flex items-center justify-center gap-1.5 px-3 rounded-xl bg-cyan-400/10 border border-cyan-400/30 text-cyan-300 text-sm font-bold whitespace-nowrap hover:bg-cyan-400/20 cursor-pointer transition-colors"
              >
                {boton} <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            </div>
          </li>
        ))}
      </ul>
      <div className="px-5 sm:px-8 lg:px-0">
        <VerMas onClick={() => navegar('/productos')}>Ver precios y todos los detalles</VerMas>
      </div>
    </div>
  </section>
);

/* ── 4. Quiénes somos ────────────────────────────────────────────────── */
export const EquipoCorto: React.FC = () => (
  <section id="equipo" className="py-14 sm:py-20 border-t border-slate-800/50 scroll-mt-20">
    <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
      <Titulo
        chip="Quiénes somos"
        titulo="Quién está detrás"
        bajada="Somos una startup colaborativa nacida en Rosario: María Sofía Genta, con un equipo formado por ingenieros y distintos profesionales que cubren todo el ciclo de desarrollo del software."
      />
      <EquipoAreas />

      {/* Sumate a colaborar: abre el formulario */}
      <div id="colaborar" className="scroll-mt-24 mt-8 flex flex-col sm:flex-row sm:items-center gap-4 p-5 rounded-2xl bg-slate-900/75 border border-emerald-400/40">
        <span className="w-11 h-11 rounded-xl border border-emerald-400/50 bg-emerald-500/10 text-emerald-300 flex items-center justify-center shrink-0">
          <Users className="w-5 h-5" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-base sm:text-lg font-bold text-white leading-snug">Sumate a colaborar con nosotros</p>
          <p className="mt-0.5 text-sm text-slate-300">Completá el formulario y te contactamos.</p>
        </div>
        <a href={COLABORAR_FORM} target="_blank" rel="noopener noreferrer" className="shrink-0 self-start sm:self-center inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-accion-400 hover:bg-accion-300 text-slate-950 text-sm font-bold">
          Completar el formulario <ArrowRight className="w-4 h-4" />
        </a>
      </div>
    </div>
  </section>
);

/* ── 5. ¿Querés saber más? ─────────────────────────────────────────────── */
const SECCIONES: { icon: React.ElementType; titulo: string; linea: string; ruta: string }[] = [
  { icon: Layers, titulo: 'Servicios', linea: 'Lo que hacemos a medida', ruta: '/servicios' },
  { icon: Boxes, titulo: 'Productos', linea: 'Golondrina, CHAJÁ y sistemas listos para adaptar', ruta: '/productos' },
  { icon: Calculator, titulo: 'Precios', linea: 'Combos y presupuesto a tu medida', ruta: '/presupuesto' },
  { icon: Users, titulo: 'Nosotros', linea: 'Quiénes somos y cómo trabajamos', ruta: '/nosotros' },
  { icon: BookOpen, titulo: 'Blog', linea: 'Ideas cortas para tu negocio', ruta: '/blog' },
];

export const SaberMas: React.FC = () => (
  <section id="saber-mas" className="py-14 sm:py-20 border-t border-slate-800/50 scroll-mt-20">
    <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
      <Titulo chip="¿Querés saber más?" titulo="Elegí qué te interesa" />
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {SECCIONES.map(({ icon: Icon, titulo, linea, ruta }) => (
          <li key={titulo}>
            <a
              href={ruta}
              className="flex items-center gap-3.5 p-4 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-cyan-500/50 transition-colors group"
            >
              <span className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-300 shrink-0">
                <Icon className="w-5 h-5" />
              </span>
              <span className="flex-1 min-w-0">
                <span className="block font-bold text-white">{titulo}</span>
                <span className="block text-xs sm:text-sm text-slate-400">{linea}</span>
              </span>
              <ChevronRight className="w-5 h-5 text-slate-500 group-hover:text-cyan-300 shrink-0" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

/* ── Robótica: un bloque corto ─────────────────────────────────────────── */
export const RoboticaCorta: React.FC = () => (
  <section id="robotica" className="py-8 border-t border-slate-800 scroll-mt-20">
    <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
      <div className="rounded-2xl bg-slate-900/75 border border-slate-800 border-t-2 border-t-violet-400 overflow-hidden">
        <div className="grid md:grid-cols-2 md:divide-x divide-y md:divide-y-0 divide-slate-800">
          {/* 1. Lo que hacemos nosotros en robótica: para despertar el interés */}
          <div className="p-5 sm:p-6 flex flex-col">
            <p className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-violet-300">
              <Bot className="w-4 h-4" /> Robótica
            </p>
            <h2 className="mt-2 text-xl sm:text-2xl font-extrabold text-white leading-tight">También construimos y competimos con robots</h2>
            <p className="mt-2 mb-4 text-[15px] text-slate-300 leading-relaxed">
              Terminamos 7° en la <strong className="font-bold text-white">Challenge JAR 2026</strong> de las XIII Jornadas Argentinas de Robótica, en Rosario, y ya estamos pensando en la próxima edición.
            </p>
            <a
              href="https://www.instagram.com/p/DglnOkuJHhO/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-auto self-start inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-violet-400/70 text-violet-200 hover:bg-violet-400 hover:text-slate-950 text-sm font-bold transition-colors"
            >
              <Play className="w-4 h-4" /> Ver el video de la competencia
            </a>
          </div>

          {/* 2. El servicio: esa misma experiencia, aplicada al negocio de quien lee */}
          <div className="p-5 sm:p-6 flex flex-col">
            <p className="text-xs font-mono uppercase tracking-[0.18em] text-slate-400">Para tu negocio</p>
            <h3 className="mt-2 text-xl sm:text-2xl font-extrabold text-white leading-tight">Esa experiencia la ponemos en tu proyecto</h3>
            <p className="mt-2 mb-4 text-[15px] text-slate-300 leading-relaxed">
              Diseñamos el software de tu sistema. Y si vemos que es viable, también desarrollamos el hardware.
            </p>
            <button
              type="button"
              onClick={abrirFormularioRobotica}
              className="mt-auto self-start inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-violet-400 hover:bg-violet-300 text-slate-950 text-sm font-bold cursor-pointer"
            >
              Consultar por un proyecto de robótica <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
);

/* ── 6. Contacto rápido ───────────────────────────────────────────────── */
export const ContactoRapido: React.FC = () => (
  <section id="contacto-rapido" className="py-6 border-t border-slate-800/50 scroll-mt-20">
    <div className="max-w-md mx-auto px-5 text-center">
      <span className="text-xs sm:text-[11px] font-mono uppercase tracking-[0.18em] text-cyan-400">Contacto</span>
      <h2 className="mt-1 text-lg font-bold text-white">Contanos qué necesitás</h2>
      <p className="mt-1 text-sm font-bold text-amber-300">El diagnóstico inicial es gratuito.</p>
      <div className="mt-3 flex flex-col sm:flex-row gap-2 justify-center">
        <a
          href={whatsappLink('Hola MSG Soluciones Digitales, quiero consultar por una solución para mi negocio. Mi negocio es: "" y lo que necesito es: ""')}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-accion-400 hover:bg-accion-300 text-slate-950 text-xs font-bold"
        >
          <MessageCircle className="w-4 h-4" /> WhatsApp
        </a>
        <a
          href={ventasMailto('Consulta desde MSG Soluciones Digitales', 'Hola MSG Soluciones Digitales, quiero consultar por una solución para mi negocio. Mi negocio es: "" y lo que necesito es: ""')}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-white text-xs font-semibold"
        >
          <Mail className="w-4 h-4 text-cyan-300" /> {VENTAS_EMAIL}
        </a>
      </div>
      <a href="/contacto" className="mt-2 py-1 inline-block text-xs text-cyan-300 underline underline-offset-4">Prefiero personalizar mi mensaje en el formulario</a>
    </div>
  </section>
);

/* ── Cierre de cada página interna ────────────────────────────────────── */
export const CierrePagina: React.FC = () => (
  <section className="py-8 border-t border-slate-800">
    <div className="max-w-3xl mx-auto px-5 flex flex-col sm:flex-row items-center justify-between gap-4">
      <div className="text-center sm:text-left">
        <h2 className="text-lg font-bold text-white">¿Lo querés para tu negocio?</h2>
        <p className="text-sm text-slate-400">Contanos qué necesitás y te respondemos en el día.</p>
      </div>
      <div className="flex flex-wrap justify-center gap-2 shrink-0">
        <a
          href={whatsappLink('Hola MSG Soluciones Digitales, quiero consultar por una solución para mi negocio. Mi negocio es: "" y lo que necesito es: ""')}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-cyan-500 text-white text-sm font-bold"
        >
          <MessageCircle className="w-4 h-4" /> WhatsApp
        </a>
        <a href="/contacto" className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-white/40 text-white text-sm font-bold">
          Formulario
        </a>
      </div>
    </div>
  </section>
);
