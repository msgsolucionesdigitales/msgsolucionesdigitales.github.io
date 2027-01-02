'use client';

// Página propia de un servicio: qué es, para quién, qué incluye, cómo trabajamos y preguntas.
// Los textos están en data/serviciosPaginas.ts; el ícono, el color y el precio salen de donde ya estaban.
import React, { useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Check, ChevronRight, MessageCircle } from 'lucide-react';
import { SERVICES } from './ServicesSection';
import { CATEGORIAS, tintaDe } from '../data/categorias';
import { SERVICIOS_SOFTWARE, textoPrecio } from '../data/precios';
import { hayAnclaEnCamino } from '../rutas';
import { ID_PRECIO } from '../asistentes/funciones';
import { MENSAJE_DIAGNOSTICO, whatsappLink } from '../data/contact';
import { hrefServicio, paginaDeServicio } from '../data/serviciosPaginas';

// Los mismos seis pasos de «Cómo trabajamos» (Quiénes somos), resumidos.
const PASOS = [
  ['Análisis', 'Entendemos cómo trabajás y qué necesitás.'],
  ['Prototipo', 'Te mostramos cómo va a funcionar antes de hacerlo completo.'],
  ['Revisión con vos', 'Lo vemos juntos y seguimos cuando estás de acuerdo.'],
  ['Desarrollo y pruebas', 'Lo hacemos por entregas cortas y lo probamos en cada etapa.'],
  ['Puesta en marcha', 'Lo dejamos funcionando y capacitamos a tu equipo.'],
  ['Soporte', 'Te acompañamos después del lanzamiento.'],
];

const TARJETA = 'p-5 sm:p-6 rounded-2xl bg-slate-900/80 border border-slate-800';

export const PaginaServicioVista: React.FC<{ slug: string }> = ({ slug }) => {
  const p = paginaDeServicio(slug);
  // Al llegar, la página arranca desde arriba de todo: así se ve el camino «Inicio > Servicios > …».
  // Salvo que se venga a ver una parte puntual (Marcio, «Ver precio»).
  useEffect(() => {
    if (hayAnclaEnCamino() || window.location.hash) return;
    window.scrollTo(0, 0);
    const t = window.setTimeout(() => window.scrollTo(0, 0), 120);
    return () => window.clearTimeout(t);
  }, [slug]);
  const s = SERVICES.find((x) => x.id === p?.id);
  if (!p || !s) return null;
  const Icon = s.icon;
  const color = CATEGORIAS[s.categoria].hex;
  const precio = SERVICIOS_SOFTWARE.find((x) => x.id === (ID_PRECIO[s.id] ?? s.id));
  const esDiagnostico = s.id === 'analisis-qa';
  // En la página de CRM, la sigla debe conservarse siempre en mayúsculas.
  const mostrarTexto = (texto: string) => s.id === 'crm' ? texto.replace(/\bcrm\b/gi, 'CRM') : texto;
  const nombre = mostrarTexto(s.title.split(':')[0]);
  const mensaje = s.id === 'crm' ? 'Hola MSG Soluciones Digitales, quiero solicitar una prueba piloto de 7 días del CRM para mi empresa. Mi empresa es: ' : esDiagnostico ? MENSAJE_DIAGNOSTICO : `Hola MSG Soluciones Digitales, quiero consultar por el servicio «${nombre}». Quisiera que me confirmen si está disponible. Mi negocio es: `;
  // Primero los de la misma área; si son pocos, se completa con el diagnóstico y con otros servicios.
  // Sin repetir ninguno ni mostrar el de esta misma página.
  const candidatos = [...SERVICES.filter((x) => x.categoria === s.categoria), ...SERVICES.filter((x) => x.id === 'analisis-qa'), ...SERVICES];
  const otros = candidatos.filter((x, i) => x.id !== s.id && candidatos.findIndex((y) => y.id === x.id) === i).slice(0, Math.max(3, SERVICES.filter((x) => x.categoria === s.categoria).length - 1));

  return (
    <article className="py-6 sm:py-10">
      <div className="max-w-4xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Camino: Inicio > Servicios > este servicio */}
        <nav aria-label="Estás en" className="flex flex-wrap items-center gap-1 text-xs sm:text-sm text-slate-400 mb-5">
          <Link href="/" className="hover:text-white underline-offset-4 hover:underline">Inicio</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link href="/servicios/" className="hover:text-white underline-offset-4 hover:underline">Servicios</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-slate-300">{nombre}</span>
        </nav>

        <header className="flex items-start gap-4">
          <span className="w-14 h-14 rounded-2xl border flex items-center justify-center shrink-0" style={{ color: tintaDe(color), borderColor: `${color}66`, background: `${color}1f` }}>
            <Icon className="w-7 h-7" />
          </span>
          <div className="min-w-0">
            <span className="inline-block text-[11px] font-mono uppercase tracking-wider px-2 py-0.5 rounded border" style={{ color: tintaDe(color), borderColor: `${color}80`, background: `${color}1a` }}>
              {CATEGORIAS[s.categoria].nombre}
            </span>
            <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">{mostrarTexto(p.h1)}</h1>
            <p className="mt-2 text-lg text-slate-300">{mostrarTexto(s.description)}</p>
          </div>
        </header>

        <div className="mt-6 space-y-4 text-base text-slate-300 leading-relaxed">
          {p.parrafos.map((t) => <p key={t}>{mostrarTexto(t)}</p>)}
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <a href={whatsappLink(mensaje)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-3 rounded-xl boton-verde font-bold text-sm">
            <MessageCircle className="w-4 h-4" /> {s.id === 'crm' ? 'Pedir prueba piloto de 7 días con mi empresa' : esDiagnostico ? 'Pedir el diagnóstico por WhatsApp' : 'Consultar por WhatsApp'}
          </a>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
          <section className={TARJETA} style={{ borderTopColor: color, borderTopWidth: 2 }}>
            <h2 className="text-xl font-bold text-white">¿Es para vos?</h2>
            <ul className="mt-3 space-y-2">
              {p.paraQuien.map((t) => (
                <li key={t} className="flex items-start gap-2 text-sm sm:text-base text-slate-300 leading-snug">
                  <Check className="w-4 h-4 shrink-0 mt-1" style={{ color }} /> <span>{mostrarTexto(t)}</span>
                </li>
              ))}
            </ul>
          </section>
          <section className={TARJETA} style={{ borderTopColor: color, borderTopWidth: 2 }}>
            <h2 className="text-xl font-bold text-white">Qué incluye</h2>
            <ul className="mt-3 space-y-2">
              {p.incluye.map((t) => (
                <li key={t} className="flex items-start gap-2 text-sm sm:text-base text-slate-300 leading-snug">
                  <Check className="w-4 h-4 shrink-0 mt-1" style={{ color }} /> <span>{mostrarTexto(t)}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {s.id === 'paginas-web' && (
          <Link href="/paginas-web/" className={`mt-5 flex items-center justify-between gap-3 hover:border-cyan-500/50 ${TARJETA}`}>
            <span><span className="block text-base font-bold text-white">Mirá páginas web que hicimos</span><span className="block mt-0.5 text-sm text-slate-400">Trabajos publicados y qué es el SEO</span></span>
            <ArrowRight className="w-5 h-5 shrink-0 text-cyan-300" aria-hidden="true" />
          </Link>
        )}

        {precio && (
          <section id={`precio-${s.id}`} className={`mt-5 scroll-mt-28 ${TARJETA}`}>
            <h2 className="text-xl font-bold text-white">Precio de referencia</h2>
            <p className="mt-2 text-base text-slate-300">
              <b className="text-white">{textoPrecio(precio).replace(/^./, (c) => c.toUpperCase())}</b>
              {precio.badge === 'Por mes' && ' por mes'}
              {esDiagnostico ? '. No tiene costo ni te compromete a contratar.' : '. El precio final se confirma con el presupuesto definido luego del diagnóstico inicial gratuito.'}
            </p>
            {!esDiagnostico && (
              <p className="mt-2 text-sm text-slate-400">
                Podés armar un presupuesto estimado en <Link href="/presupuesto/" className="text-cyan-300 underline underline-offset-4">Presupuesto</Link>.
              </p>
            )}
          </section>
        )}

        <section className="mt-8">
          <h2 className="text-2xl font-bold text-white">Cómo trabajamos</h2>
          <ol className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {PASOS.map(([titulo, texto], i) => (
              <li key={titulo} className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
                <span className="font-mono text-xs" style={{ color: tintaDe(color) }}>{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-1 text-base font-bold text-white">{titulo}</h3>
                <p className="mt-1 text-sm text-slate-400 leading-snug">{texto}</p>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-sm text-slate-400">
            Somos una startup colaborativa de modalidad remota nacida en Rosario. Trabajamos con PyMEs e industrias de cualquier lugar.
          </p>
        </section>

        <section className="mt-8">
          <h2 className="text-2xl font-bold text-white">Preguntas frecuentes</h2>
          <div className="mt-4 space-y-3">
            {p.preguntas.map(({ p: pregunta, r }) => (
              <div key={pregunta} className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
                <h3 className="text-base font-bold text-white">{mostrarTexto(pregunta)}</h3>
                <p className="mt-1 text-sm sm:text-base text-slate-300 leading-relaxed">{mostrarTexto(r)}</p>
                {/^¿Cómo lo pido/.test(pregunta) && (
                  <a href={whatsappLink(mensaje)} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl boton-verde font-bold text-sm">
                    <MessageCircle className="w-4 h-4" /> Escribir por WhatsApp
                  </a>
                )}
              </div>
            ))}
          </div>
        </section>

        <section className="mt-8">
          <h2 className="text-xl font-bold text-white">Otros servicios</h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {otros.map((x) => (
              <li key={x.id}>
                <Link href={hrefServicio(x.id)} className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900/70 border border-slate-800 text-sm text-slate-200 hover:border-cyan-500/50 hover:text-white">
                  {x.title.split(':')[0]} <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/servicios/" className="mt-5 inline-flex items-center gap-1.5 text-sm text-cyan-300 underline underline-offset-4">
            <ArrowLeft className="w-4 h-4" /> Ver todos los servicios
          </Link>
        </section>
      </div>
    </article>
  );
};
