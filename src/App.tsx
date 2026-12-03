/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ListaSecciones, SeccionesCelu } from './components/inicio/ListaSecciones';
import React, { Suspense, lazy } from 'react';
import { ProductosPropios } from './components/ProductosPropios';
import { ServicesSection } from './components/ServicesSection';
import { AboutSection } from './components/AboutSection';
import { StackSection } from './components/StackSection';
import { PortfolioSection } from './components/PortfolioSection';
import { BillingModule } from './components/billing/BillingModule';
import { HowWeWorkSection } from './components/HowWeWorkSection';
import { ContactSection } from './components/ContactSection';
import { Asistente } from './components/Asistente';
import { Arrepentimiento } from './components/Arrepentimiento';
import { Combos } from './components/extra/Combos';
import { Blog } from './components/extra/Blog';
import { FondoColor } from './components/FondoColor';
import { useAparecer } from './components/inicio/useAparecer';
import { HeroCorto, CierrePagina, QueHacemos, PorQueElegirnos, ProductosInicio, EquipoCorto, ContactoRapido } from './components/inicio/Inicio';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { NoEncontrada } from './components/NoEncontrada';
import { useRuta, NO_ENCONTRADA, type Ruta } from './rutas';
import { TITULO_NO_ENCONTRADA, tituloDe, descripcionDe, urlDe } from './data/paginas';
import { VentanaServicio } from './asistentes/VentanaServicio';

// para que el inicio cargue rápido en el celular.

const Cargando: React.FC = () => (
  <div className="min-h-[70vh] flex items-center justify-center" role="status" aria-live="polite">
    <span className="w-8 h-8 rounded-full border-2 border-cyan-400/30 border-t-cyan-400 animate-spin" aria-hidden="true" />
    <span className="sr-only">Cargando…</span>
  </div>
);

// El inicio es un resumen corto; cada tema largo tiene su propia página.
// Títulos y descripciones viven en data/paginas.ts (los usa también el build).
// El estudio de robótica arrastra three.js: se descarga solo al entrar a /robotica
const RobotStudioSection = lazy(() => import('./components/robotics/RobotStudioSection').then((m) => ({ default: m.RobotStudioSection })));

const CONTENIDO: Record<Exclude<Ruta, '/'>, React.ReactNode> = {
  '/servicios': <ServicesSection />,
  '/productos': <ProductosPropios />,
  '/proyectos': <PortfolioSection />,
  '/presupuesto': <><BillingModule /><Combos /></>,
  '/tecnologias': <StackSection />,
  // Quiénes somos incluye Cómo trabajamos.
  '/nosotros': <><AboutSection /><HowWeWorkSection /></>,
  '/contacto': <ContactSection />,
  '/robotica': (
    <>
      <section className="pt-4 pb-2">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <p className="text-xs font-mono uppercase tracking-[0.18em] text-amber-300">Robótica</p>
          <p className="mt-2 text-xl sm:text-2xl font-bold text-white leading-snug max-w-3xl">
            Diseñamos el software de tu sistema. Y si vemos que es viable, también desarrollamos el hardware.
          </p>
        </div>
      </section>
      <RobotStudioSection />
    </>
  ),
  '/blog': <Blog />,
};

const ponerMeta = (selector: string, atributo: 'content' | 'href', valor: string) => {
  document.querySelector(selector)?.setAttribute(atributo, valor);
};

// Una página inexistente no tiene que aparecer en Google: noindex mientras se ve el aviso.
const ponerNoIndex = (activo: boolean) => {
  let meta = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
  if (!activo) {
    meta?.remove();
    return;
  }
  if (!meta) {
    meta = document.createElement('meta');
    meta.name = 'robots';
    document.head.appendChild(meta);
  }
  meta.content = 'noindex';
};

export default function App() {
  const ruta = useRuta();

  React.useEffect(() => {
    ponerNoIndex(ruta === NO_ENCONTRADA);
    if (ruta === NO_ENCONTRADA) {
      document.title = TITULO_NO_ENCONTRADA;
      return;
    }
    const titulo = tituloDe(ruta);
    const descripcion = descripcionDe(ruta);
    const url = urlDe(ruta);
    document.title = titulo;
    ponerMeta('meta[name="description"]', 'content', descripcion);
    ponerMeta('meta[property="og:title"]', 'content', titulo);
    ponerMeta('meta[property="og:description"]', 'content', descripcion);
    ponerMeta('meta[property="og:url"]', 'content', url);
    ponerMeta('link[rel="canonical"]', 'href', url);
  }, [ruta]);

  useAparecer(ruta);

  return (
    <div className="relative min-h-screen text-slate-100 flex flex-col selection:bg-cyan-500/20 selection:text-cyan-300">
      <FondoColor />
      <Navbar />
      <ListaSecciones />
      <SeccionesCelu />

      <main className="flex-1 w-full lg:pl-56">
        {ruta === '/' ? (
          <>
            <HeroCorto />
            <QueHacemos />
            <PorQueElegirnos />
            <ProductosInicio />
            <HowWeWorkSection />
            <EquipoCorto />
            <ContactoRapido />
          </>
        ) : ruta === NO_ENCONTRADA ? (
          <div className="pt-20 sm:pt-[84px]">
            <NoEncontrada />
          </div>
        ) : (
          <div key={ruta} className="pt-20 sm:pt-[84px]">
            <Suspense fallback={<Cargando />}>
              {CONTENIDO[ruta]}
            </Suspense>
            {ruta !== '/contacto' && <CierrePagina />}
          </div>
        )}
      </main>

      <div className="lg:pl-56"><Footer /></div>

      {/* Marcio: el chat de ayuda */}
      <Asistente />
      {/* Ventana con la info de un servicio (se abre al elegirlo) */}
      <VentanaServicio />

      {/* Botón de arrepentimiento / baja (se abre con #arrepentimiento o #baja) */}
      <Arrepentimiento />
    </div>
  );
}
