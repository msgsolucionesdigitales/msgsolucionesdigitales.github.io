'use client';

// Páginas web realizadas: los trabajos, por qué conviene tener una página y qué es el SEO.
import React from 'react';
import { ArrowRight, Check, Clock, ExternalLink, FileText, Gauge, Globe, MapPin, MessageCircle, Search, ShieldCheck, Smartphone } from 'lucide-react';
import { WEBS_REALIZADAS } from '../data/websRealizadas';
import { hrefServicio } from '../data/serviciosPaginas';
import { whatsappLink } from '../data/contact';

const MENSAJE = 'Hola MSG Soluciones Digitales, vi las páginas web que hicieron y quiero consultar por una para mi negocio. Mi negocio es: ';

const RAZONES = [
  { icon: Search, titulo: 'Te encuentran', texto: 'Mucha gente busca en Google antes de comprar o contratar. Sin página, es más difícil que llegue a vos.' },
  { icon: ShieldCheck, titulo: 'Da confianza', texto: 'Quien no te conoce puede ver quién sos, qué hacés y tus trabajos antes de escribirte.' },
  { icon: Clock, titulo: 'Está siempre abierta', texto: 'Muestra tus servicios y recibe consultas a cualquier hora, también cuando cerraste.' },
  { icon: Globe, titulo: 'Es tuya', texto: 'En las redes dependés de sus reglas y de a quién le muestran tus publicaciones. En tu página decidís vos.' },
];

const SEO = [
  { icon: FileText, titulo: 'Títulos y textos claros', texto: 'Cada página dice qué ofrecés y dónde, con las palabras que usa tu cliente para buscarte.' },
  { icon: Gauge, titulo: 'Que cargue rápido', texto: 'Si tarda, la gente se va. Cuidamos el peso de las imágenes y del sitio.' },
  { icon: Smartphone, titulo: 'Bien en el celular', texto: 'Google mira sobre todo la versión para celular de tu página.' },
  { icon: MapPin, titulo: 'Datos para Google', texto: 'Mapa del sitio, descripciones e información de tu negocio en el formato que leen los buscadores.' },
];

const TARJETA = 'p-4 sm:p-5 rounded-2xl bg-slate-900/80 border border-slate-800';

const Bloque: React.FC<{ id: string; titulo: string; bajada: string; items: typeof RAZONES }> = ({ id, titulo, bajada, items }) => (
  <section id={id} className="mt-10 scroll-mt-28">
    <h2 className="text-2xl font-bold text-white">{titulo}</h2>
    <p className="mt-2 max-w-3xl text-base text-slate-300 leading-relaxed">{bajada}</p>
    <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
      {items.map(({ icon: Icono, titulo: t, texto }) => (
        <li key={t} className={TARJETA}>
          <Icono className="w-5 h-5 text-cyan-400" aria-hidden="true" />
          <h3 className="mt-2 text-base font-bold text-white">{t}</h3>
          <p className="mt-1 text-sm text-slate-400 leading-snug">{texto}</p>
        </li>
      ))}
    </ul>
  </section>
);

export const PaginasWebSection: React.FC = () => (
  <section id="paginas-web-realizadas" className="py-6 sm:py-8 scroll-mt-24">
    <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
      <div className="max-w-3xl mb-6">
        <p className="text-xs font-mono uppercase tracking-[0.18em] text-cyan-400 mb-2">Nuestros trabajos</p>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">Páginas web realizadas</h1>
        <p className="mt-2 text-base text-slate-300 leading-relaxed">Páginas que hicimos y que ya están publicadas. Entrá y recorrelas.</p>
      </div>

      <ul className="space-y-5">
        {WEBS_REALIZADAS.map((w) => (
          <li key={w.id} id={`web-${w.id}`} className="p-4 sm:p-6 rounded-3xl bg-slate-900/80 border border-slate-800 grid grid-cols-1 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] gap-6 lg:gap-8 items-center">
            <a href={w.url} target="_blank" rel="noopener noreferrer" aria-label={`Abrir la página de ${w.nombre}`} className="relative block pr-8 pb-6 sm:pr-12 sm:pb-8">
              <span className="block rounded-xl overflow-hidden border border-slate-700 shadow-xl">
                <span className="flex items-center gap-1.5 px-3 h-6 bg-slate-800" aria-hidden="true">
                  {[0, 1, 2].map((i) => <span key={i} className="w-2 h-2 rounded-full bg-slate-500" />)}
                </span>
                <img src={w.compu} width={1360} height={800} alt={`Página web de ${w.nombre} en una computadora`} className="block w-full h-auto" />
              </span>
              <img src={w.celular} width={390} height={800} loading="lazy" alt={`Página web de ${w.nombre} en un celular`} className="absolute right-0 bottom-0 w-[21%] h-auto rounded-xl sm:rounded-2xl border-4 border-slate-800 shadow-2xl" />
            </a>
            <div>
              <p className="text-xs font-mono uppercase tracking-[0.14em] text-cyan-400">{w.rubro}</p>
              <h2 className="mt-1 text-2xl font-extrabold text-white">{w.nombre}</h2>
              <p className="mt-2 text-base text-slate-300 leading-relaxed">{w.descripcion}</p>
              <ul className="mt-3 space-y-1.5">
                {w.tiene.map((t) => (
                  <li key={t} className="flex items-start gap-2 text-sm text-slate-200 leading-snug"><Check className="w-4 h-4 mt-0.5 shrink-0 text-cyan-400" aria-hidden="true" /> {t}</li>
                ))}
              </ul>
              <p className="mt-3 text-sm text-slate-400 leading-snug"><b className="text-slate-200">SEO:</b> {w.seo}</p>
              <a href={w.url} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-cyan-400 text-sm font-bold text-white hover:bg-cyan-500/10 transition-colors max-sm:w-full">
                Visitar la página <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </li>
        ))}
      </ul>

      <Bloque id="por-que-una-web" titulo="Por qué es importante tener una página web" bajada="Es el lugar donde un posible cliente decide si te escribe o sigue buscando." items={RAZONES} />
      <Bloque id="que-es-el-seo" titulo="Qué es el SEO" bajada="Es preparar tu página para que Google la entienda y la muestre cuando alguien busca lo que ofrecés. No se paga por clic, como un anuncio, y lleva tiempo: la posición depende también de tu rubro y de la competencia. Por eso lo cuidamos desde el primer día." items={SEO} />

      <div className="mt-10 p-5 sm:p-6 rounded-2xl bg-slate-900/80 border border-slate-800 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white">¿Querés la tuya?</h2>
          <p className="mt-1 text-sm sm:text-base text-slate-300">Contanos qué hace tu negocio y lo vemos en el diagnóstico inicial gratuito.</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2.5 shrink-0">
          <a href={whatsappLink(MENSAJE)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl boton-verde font-bold text-sm">
            <MessageCircle className="w-4 h-4" aria-hidden="true" /> Consultar por WhatsApp
          </a>
          <a href={hrefServicio('paginas-web')} className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-cyan-400 text-sm font-bold text-white hover:bg-cyan-500/10">
            Ver el servicio y el precio <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  </section>
);
