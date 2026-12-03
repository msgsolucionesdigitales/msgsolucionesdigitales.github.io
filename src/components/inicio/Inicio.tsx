import { EscenarioAsistentes } from '../../asistentes/AsistentesPorFuncion';
import { GolondrinaConfigurable } from '../../asistentes/GolondrinaConfigurable';
import { Logo3D } from './Logo3D';
import React from 'react';
import { Carrusel } from './Carrusel';
import {
  ArrowRight, BookOpen, Target, Globe, Globe2, Palette, ShoppingCart, Megaphone, Compass, Search, Eye, MapPin, Package, KeyRound, CreditCard, Smile, Headset, Unlock, Smartphone, Contact, ExternalLink, Flag, Instagram, Linkedin, Workflow, Bot, ShieldCheck, Code2, Cpu, MessageCircle, Mail, Layers, Lock, Boxes, FolderKanban, Calculator, ChevronRight, Camera,
  MessageSquare,
} from 'lucide-react';
import { GolondrinaLogo } from '../LogosProductos';
import { TecnorosLogo } from '../TecnorosLogo';
import { EquipoAreas } from '../EquipoAreas';
import { irA, navegar } from '../../rutas';
import { elegirEquipo3D, type Equipo3D } from '../../equipo3d';
import { whatsappLink, ventasMailto, VENTAS_EMAIL } from '../../data/contact';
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
    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
  </button>
);

/* ── 1. Hero ───────────────────────────────────────────────────────────── */
export const HeroCorto: React.FC = () => (
  <section id="inicio" className="relative pt-[104px] pb-12 sm:pt-[128px] sm:pb-16 overflow-hidden">
    <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 grid gap-8 lg:grid-cols-[1.12fr_1fr] items-center">
      <div className="min-w-0">
        <p className="text-xs font-mono uppercase tracking-[0.2em] text-cyan-400 mb-3">
          Ingeniería de software & automatización · Rosario
        </p>
        <h1 className="text-[clamp(2rem,3.9vw,3.3rem)] font-extrabold tracking-tight text-white leading-[1.08]">
          Todo gran proyecto empieza{' '}
          <span className="bg-gradient-to-r from-cyan-300 via-sky-300 to-blue-400 bg-clip-text text-transparent">
            con un mensaje
          </span>
        </h1>
        <p className="mt-4 text-lg sm:text-xl font-semibold text-cyan-100">
          Escribinos y lo convertimos en software que funciona desde el primer día.
        </p>
        <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-xl leading-relaxed">
          Diseñamos el sistema a medida de tu operación. Y si tu proyecto lo requiere, también desarrollamos e instalamos el hardware.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a
            href={whatsappLink('Hola MSG Soluciones Digitales, tengo un proyecto y quiero contarles: ')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-400 to-cyan-300 hover:from-cyan-300 hover:to-cyan-200 text-slate-950 font-extrabold shadow-lg shadow-cyan-500/20 transition-all hover:scale-[1.02]"
          >
            Escribinos <ArrowRight className="w-4 h-4" />
          </a>
          <button
            type="button"
            onClick={() => navegar('/servicios')}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900/70 border border-slate-700 hover:border-cyan-400/60 text-white font-semibold transition-colors cursor-pointer"
          >
            Ver servicios
          </button>
          <button
            type="button"
            onClick={() => navegar('/productos')}
            className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl text-cyan-300 hover:text-cyan-200 font-semibold transition-colors cursor-pointer"
          >
            Explorar productos <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
      <Logo3D />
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
  'transition-all duration-200 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:translate-y-1 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-focus-visible:opacity-100 [@media(hover:hover)]:group-focus-visible:translate-y-0';

export const QueHacemos: React.FC = () => (
  <section id="que-hacemos" className="py-12 sm:py-16 border-t border-slate-800 scroll-mt-20">
    <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
      <div className="relative overflow-hidden rounded-3xl border border-slate-800 bg-[#071426]/90 px-4 py-7 sm:px-8 sm:py-9 shadow-2xl">
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[420px] h-[220px] bg-blue-500/12 blur-3xl rounded-full pointer-events-none" />
        <div className="relative">
          <div className="flex items-center gap-3 px-1">
            <TecnorosLogo className="w-9 h-9 shrink-0" />
            <span className="text-xs font-mono uppercase tracking-[0.18em] text-cyan-400">Qué hacemos</span>
            <span className="ml-auto hidden sm:block text-xs text-slate-400">Pasá el mouse por una tarjeta para ver el detalle</span>
          </div>

          <div className="mt-5">
            <Carrusel etiqueta="Servicios" anchoItem="w-[78%] sm:w-[calc((100%-2rem)/3)] lg:w-[calc((100%-3rem)/4)]">
              {SERVICIOS.map(({ icon: Icon, titulo, linea, ir }) => (
                <button
                  key={titulo}
                  type="button"
                  onClick={() => irA(ir, true)}
                  className="group h-full w-full text-left p-4 sm:p-5 rounded-2xl bg-[#0B1F3A]/85 border border-slate-800 hover:border-cyan-400/60 focus-visible:border-cyan-400/60 focus:outline-none transition-colors cursor-pointer flex flex-col"
                >
                  <span className="flex items-center gap-3">
                    <span className="w-11 h-11 rounded-xl bg-cyan-500/10 border border-cyan-400/40 flex items-center justify-center text-cyan-300 shrink-0 transition-all group-hover:bg-cyan-400/15 group-hover:border-cyan-300">
                      <Icon className="w-5 h-5" strokeWidth={1.75} />
                    </span>
                    <span className="text-sm sm:text-base font-bold text-white leading-tight">{titulo}</span>
                  </span>
                  <span className={`mt-3 block text-sm text-slate-300 leading-snug min-h-[2.6rem] ${OCULTA_HASTA_INTERACTUAR}`}>{linea}</span>
                  <span className={`mt-2 inline-flex items-center gap-1 text-xs font-semibold text-cyan-300 ${OCULTA_HASTA_INTERACTUAR}`}>
                    Ver más <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </button>
              ))}
            </Carrusel>
          </div>

          <div className="mt-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 px-1">
            <div>
              <p className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-tight">
                Todo para que tu negocio <span className="text-cyan-400">crezca con vos</span>
              </p>
              <p className="mt-1 text-base sm:text-lg font-extrabold tracking-tight text-white">MSG<span className="text-cyan-400"> Soluciones Digitales</span></p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href="/presupuesto"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-cyan-400 text-slate-950 font-bold shadow-lg shadow-cyan-500/20 hover:bg-cyan-300 transition-colors"
              >
                Cotizá ahora <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="/servicios"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-slate-700 text-white font-semibold hover:border-cyan-400/60 transition-colors"
              >
                Ver todos los servicios
              </a>
            </div>
          </div>
        </div>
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
        {RAZONES.map(({ icon: Icon, titulo, linea }) => (
          <li key={titulo} className="flex sm:flex-col items-start gap-4 p-5 rounded-2xl bg-slate-900/75 border border-slate-800 hover:border-emerald-500/35 transition-colors">
            <span className="w-11 h-11 rounded-xl bg-emerald-500/15 border border-emerald-400/35 flex items-center justify-center text-emerald-300 shrink-0">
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
  { logo: GolondrinaLogo, nombre: 'Golondrina Personal', linea: 'Le decís qué avisarte, por voz o texto. Conectás tus apps sin aprender nada.', boton: 'Probar la demo', ir: 'golondrina-personal-demo', estado: 'Disponible', acento: 'text-emerald-300' },
  { logo: MessageSquare, nombre: 'Mostrador', linea: 'Chatbot con IA que atiende a tus clientes 24/7 con la información real de tu negocio.', boton: 'Verlo funcionando', ir: 'mostrador-demo', estado: 'Disponible', acento: 'text-violet-300' },
  { logo: Cpu, nombre: 'CHAJÁ', linea: 'Un equipo chiquito que cuida tu red y tus equipos, y te avisa si algo cambia.', boton: 'Verlo en 3D', ir: 'hardware-studio-3d', equipo: 'colibri', estado: 'A demanda', acento: 'text-cyan-300' },
];

export const ProductosInicio: React.FC = () => (
  <section id="productos-inicio" className="py-14 sm:py-20 border-t border-slate-800 scroll-mt-20">
    <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
      <Titulo chip="Productos propios" titulo="Nuestros productos" bajada={<><span className="lg:hidden">Deslizá para ver cada uno y probalo.</span><span className="hidden lg:inline">Elegí uno y probalo en vivo.</span></>} />
    </div>
    <div className="max-w-7xl mx-auto lg:px-12">
      <ul className="flex lg:grid lg:grid-cols-4 gap-4 overflow-x-auto lg:overflow-visible snap-x snap-mandatory px-5 sm:px-8 lg:px-0 scroll-px-5 sm:scroll-px-8 lg:scroll-px-0 pb-3 no-scrollbar">
        {PRODUCTOS_CORTOS.map(({ logo: Logo, nombre, linea, boton, ir, equipo, estado, acento }) => (
          <li key={nombre} className="snap-start shrink-0 w-[82%] sm:w-[46%] lg:w-auto">
            <div className="h-full p-5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-cyan-400/40 transition-colors flex flex-col">
              <div className="flex items-center justify-between gap-2">
                <span className="w-11 h-11 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center text-cyan-300">
                  <Logo className="w-6 h-6" />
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
        bajada="La fundadora de MSG Soluciones Digitales, con un equipo formado por profesionales."
      />
      <EquipoAreas />
    </div>
  </section>
);

/* ── 5. ¿Querés saber más? ─────────────────────────────────────────────── */
const SECCIONES: { icon: React.ElementType; titulo: string; linea: string; ruta: string }[] = [
  { icon: Layers, titulo: 'Servicios', linea: 'Todo lo que hacemos y cómo trabajamos', ruta: '/servicios' },
  { icon: Boxes, titulo: 'Productos y demos', linea: 'Simuladores, equipos en 3D y precios', ruta: '/productos' },
  { icon: FolderKanban, titulo: 'Proyectos', linea: 'Sistemas que ya están funcionando', ruta: '/proyectos' },
  { icon: Calculator, titulo: 'Presupuesto', linea: 'Calculá cuánto cuesta lo que necesitás', ruta: '/presupuesto' },
  { icon: Package, titulo: 'Combos', linea: 'Servicios juntos, a mejor precio', ruta: '/presupuesto#combos' },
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

/* ── 6. Contacto rápido ───────────────────────────────────────────────── */
export const ContactoRapido: React.FC = () => (
  <section id="contacto-rapido" className="py-14 sm:py-20 border-t border-slate-800/50 scroll-mt-20">
    <div className="max-w-3xl mx-auto px-5 text-center">
      <span className="text-xs sm:text-[11px] font-mono uppercase tracking-[0.18em] text-cyan-400">Contacto</span>
      <h2 className="mt-1.5 text-2xl sm:text-4xl font-extrabold text-white">Contanos qué necesitás</h2>
      <p className="mt-2 text-sm sm:text-base text-slate-400">El diagnóstico es sin costo. Te respondemos en el día.</p>
      <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
        <a
          href={whatsappLink('Hola MSG Soluciones Digitales, quiero consultar por una solución para mi negocio. Mi negocio es: "" y lo que necesito es: ""')}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-emerald-400 to-cyan-300 text-slate-950 font-bold"
        >
          <MessageCircle className="w-4 h-4" /> WhatsApp
        </a>
        <a
          href={ventasMailto('Consulta desde MSG Soluciones Digitales', 'Hola MSG Soluciones Digitales, quiero consultar por una solución para mi negocio. Mi negocio es: "" y lo que necesito es: ""')}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900 border border-slate-700 text-white font-semibold"
        >
          <Mail className="w-4 h-4 text-cyan-300" /> {VENTAS_EMAIL}
        </a>
      </div>
      <p className="mt-4 text-sm text-slate-300">Teléfono y WhatsApp: <a href="https://wa.me/5493413130336" target="_blank" rel="noopener noreferrer" className="font-semibold text-white underline underline-offset-4">+54 9 341 313-0336</a></p>
      <a href="/contacto" className="mt-3 py-1 inline-block text-sm text-cyan-300 underline underline-offset-4">Prefiero personalizar mi mensaje en el formulario</a>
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
