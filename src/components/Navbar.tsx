'use client';

import { IconoSoporte } from './IconosMarca';
import { COLABORAR_FORM, MENSAJE_DIAGNOSTICO, abrirWhatsappWeb, whatsappWebLink } from '../data/contact';
import { BotonTema } from './BotonTema';
import React, { useState, useEffect, useRef } from 'react';
import { Menu, ArrowUpRight, ChevronDown, ArrowRight, Cpu, Layers, FolderOpen, MessageSquare, Users, BookOpen, Code2 } from 'lucide-react';
import { TecnorosLogo } from './TecnorosLogo';
import { EVENTO_SECCIONES } from './inicio/ListaSecciones';
import { SERVICES } from './ServicesSection';
import { PRODUCTOS } from './ProductosPropios';
import { abrirSoporte, irA, navegar, useRuta } from '../rutas';

interface NavbarProps {
  onNavigate?: (sectionId: string) => void;
}

interface SubItem {
  key: string;
  label: string;
  hint?: string;
  icon: React.ElementType;
  go: () => void;
}

interface NavLink {
  label: string;
  href: string;
  id: string;
  items?: SubItem[];
}

const DEMO_PROJECTS: SubItem[] = [
  { key: 'mostrador-demo', label: 'Mostrador IA', hint: 'Chatbot comercial 24/7', icon: MessageSquare, go: () => irA('proyectos', true) },
  { key: 'punto-de-venta-demo', label: 'Punto de venta', hint: 'Caja, stock y sucursales', icon: FolderOpen, go: () => irA('proyectos', true) },
  { key: 'gestion-comercial-demo', label: 'Gestión comercial', hint: 'Cuentas corrientes y ventas', icon: Layers, go: () => irA('proyectos', true) },
  { key: 'reservas-canchas-demo', label: 'Reservas de canchas', hint: 'Turnos online autónomos', icon: FolderOpen, go: () => irA('proyectos', true) },
  { key: 'catalogo-aberturas-demo', label: 'Catálogo de aberturas', hint: 'Fotos, medidas y WhatsApp', icon: FolderOpen, go: () => irA('proyectos', true) },
];

export const Navbar: React.FC<NavbarProps> = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [contactoAbierto, setContactoAbierto] = useState(false);
  const [seccionInicio, setActiveSection] = useState('inicio');
  const ruta = useRuta();
  const SECCION_DE_PAGINA: Record<string, string> = {
    '/servicios': 'servicios',
    '/productos': 'productos',
    '/proyectos': 'proyectos',
    '/contacto': 'contacto',
    '/presupuesto': 'facturacion',
    '/tecnologias': 'sobre-nosotros',
    '/nosotros': 'sobre-nosotros',
    '/blog': 'sobre-nosotros',
  };
  const activeSection = ruta === '/' ? seccionInicio : SECCION_DE_PAGINA[ruta];
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      if (ruta !== '/') return;
      const sections = ['inicio', 'que-hacemos', 'por-que-elegirnos', 'productos-inicio', 'como-trabajamos', 'equipo', 'contacto-rapido'];
      const scrollPosition = window.scrollY + 130;

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            if (sectionId === 'que-hacemos') setActiveSection('servicios');
            else if (sectionId === 'productos-inicio') setActiveSection('productos');
            else if (sectionId === 'equipo' || sectionId === 'como-trabajamos') setActiveSection('sobre-nosotros');
            else setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [ruta]);

  useEffect(() => {
    if (!openMenu) return;
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpenMenu(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenMenu(null);
    };
    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [openMenu]);

  useEffect(() => {
    setOpenMenu(null);
    setContactoAbierto(false);
  }, [ruta]);

  const closeAll = () => {
    setOpenMenu(null);
    setContactoAbierto(false);
  };

  const navLinks: NavLink[] = [
    {
      label: 'Servicios',
      href: '/servicios',
      id: 'servicios',
      items: SERVICES.map((s) => ({
        key: s.id,
        label: s.title,
        hint: s.description,
        icon: s.icon,
        go: () => irA(`servicio-${s.id}`, true),
      })),
    },
    {
      label: 'Productos',
      href: '/productos',
      id: 'productos',
      items: PRODUCTOS.filter((p) => !/robot/i.test(p.id)).map((p) => ({
        key: p.id,
        label: p.title.split(' • ')[0],
        hint: p.category,
        icon: p.icon,
        go: () => irA(`producto-${p.id}`, true),
      })),
    },
    {
      label: 'Sistemas',
      href: '/proyectos',
      id: 'proyectos',
      items: DEMO_PROJECTS,
    },
    { label: 'Presupuesto', href: '/presupuesto', id: 'facturacion' },
    {
      label: 'Nosotros',
      href: '/nosotros',
      id: 'sobre-nosotros',
      items: [
        { key: 'sobre-nosotros', label: 'Quiénes somos', hint: 'Historia, liderazgo y equipo', icon: Users, go: () => irA('sobre-nosotros', true) },
        { key: 'como-trabajamos', label: 'Cómo trabajamos', hint: 'Metodología en 6 pasos', icon: Layers, go: () => irA('como-trabajamos', true) },
        { key: 'tecnologias', label: 'Tecnologías', hint: 'Stack web, datos y seguridad', icon: Code2, go: () => navegar('/tecnologias') },
        { key: 'blog', label: 'Blog', hint: 'Ideas prácticas para tu negocio', icon: BookOpen, go: () => navegar('/blog') },
      ],
    },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    closeAll();
    if (href === '#inicio' || href === '/') {
      if (ruta !== '/') navegar('/');
      else window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (href.startsWith('/')) {
      navegar(href as Parameters<typeof navegar>[0]);
      return;
    }
    irA(href.replace(/^#/, ''));
  };

  const pick = (item: SubItem) => {
    closeAll();
    item.go();
  };

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 border-b bg-[#071426] border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-[74px] gap-2 lg:gap-4">

          {/* En el celular el botón del menú va a la izquierda (el menú se abre de ese lado) y el logo a la derecha. */}
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event(EVENTO_SECCIONES))}
            className="lg:hidden shrink-0 p-1 mt-1.5 -ml-1 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800/80 focus:outline-none cursor-pointer"
            aria-label="Abrir menú de navegación"
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* Zone 1: marca */}
          <div className="flex items-center gap-2 shrink-0 max-lg:order-last">
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className="flex items-center gap-2.5 group py-1 shrink-0"
          >
            <TecnorosLogo className="w-9 h-9 sm:w-10 sm:h-10 shrink-0 transition-transform duration-200 group-hover:scale-105" />
            <span className="max-[479px]:hidden flex flex-col leading-none">
              <span className="text-sm sm:text-base font-extrabold tracking-tight text-white whitespace-nowrap">
                MSG <span className="text-cyan-400">Soluciones</span>
              </span>
              <span className="hidden sm:block text-[10px] font-mono uppercase tracking-[0.18em] text-slate-400 mt-0.5 whitespace-nowrap">
                Digitales
              </span>
            </span>
          </a>
          </div>

          {/* Zone 2: Primary Desktop Navigation */}
          <nav ref={navRef} aria-label="Navegación principal" className="hidden items-center gap-5 xl:gap-7 text-sm font-medium text-slate-300">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              const underline = isActive && (
                <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full" />
              );

              if (!link.items) {
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className={`relative py-1.5 transition-colors whitespace-nowrap shrink-0 hover:text-white ${
                      isActive ? 'text-white font-semibold' : 'text-slate-300'
                    }`}
                  >
                    {link.label}
                    {underline}
                  </a>
                );
              }

              const isOpen = openMenu === link.id;
              const panelId = `menu-${link.id}`;
              return (
                <div key={link.id} className="relative">
                  <button
                    type="button"
                    onClick={() => setOpenMenu(isOpen ? null : link.id)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className={`relative py-1.5 inline-flex items-center gap-1 transition-colors whitespace-nowrap shrink-0 hover:text-white cursor-pointer ${
                      isActive || isOpen ? 'text-white font-semibold' : 'text-slate-300'
                    }`}
                  >
                    <span>{link.label}</span>
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${isOpen ? 'rotate-180 text-cyan-400' : 'text-slate-400'}`} />
                    {underline}
                  </button>

                  {isOpen && (
                    <div
                      id={panelId}
                      className={`absolute top-full mt-3 rounded-2xl bg-[#091A32]/98 border border-slate-700/80 shadow-2xl shadow-black/60 p-2.5 max-h-[calc(100vh-6rem)] overflow-y-auto overscroll-contain backdrop-blur-xl ${
                        link.items.length > 6 ? 'left-1/2 -translate-x-1/2 w-[620px]' : 'left-1/2 -translate-x-1/2 w-[340px]'
                      }`}
                    >
                      <ul className={link.items.length > 6 ? 'grid grid-cols-2 gap-1' : 'flex flex-col gap-0.5'}>
                        {link.items.map((item) => {
                          const Icon = item.icon;
                          return (
                            <li key={item.key}>
                              <button
                                type="button"
                                onClick={() => pick(item)}
                                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left hover:bg-slate-800/70 transition-colors cursor-pointer group"
                              >
                                <span className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-700/80 flex items-center justify-center text-cyan-400 shrink-0 group-hover:border-cyan-400/50">
                                  <Icon className="w-4 h-4" />
                                </span>
                                <span className="flex flex-col min-w-0">
                                  <span className="text-sm font-semibold text-slate-100 group-hover:text-white leading-snug truncate">{item.label}</span>
                                  {item.hint && <span className="text-xs text-slate-400 leading-snug truncate">{item.hint}</span>}
                                </span>
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                      <a
                        href={link.href}
                        onClick={(e) => handleLinkClick(e, link.href)}
                        className="mt-2 flex items-center justify-between px-3 py-2.5 rounded-xl border-t border-slate-800 text-xs font-semibold text-cyan-300 hover:text-cyan-200 hover:bg-slate-800/50 transition-colors"
                      >
                        <span>Explorar {link.label}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Zone 3: Action Controls (2 actions max) */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <BotonTema className="inline-flex items-center justify-center w-9 h-9 rounded-xl border border-slate-700 bg-slate-900/90 text-slate-300 hover:text-white hover:border-cyan-400/60 transition-colors cursor-pointer shrink-0" />
            <a
              href={COLABORAR_FORM}
              target="_blank"
              rel="noopener noreferrer"
              className="boton-barra inline-flex items-center justify-center gap-1.5 h-9 px-4 text-xs font-bold rounded-xl border transition-colors whitespace-nowrap shrink-0 text-white bg-slate-900/90 border-slate-600 hover:border-white"
            >
              <Users className="w-3.5 h-3.5" />
              Colaborá con nosotros
            </a>
            <div className="relative" onMouseEnter={() => setContactoAbierto(true)} onMouseLeave={() => setContactoAbierto(false)}>
              <button
                type="button"
                id="boton-soporte"
                onClick={() => setContactoAbierto((v) => !v)}
                aria-expanded={contactoAbierto}
                aria-haspopup="true"
                className="boton-barra inline-flex items-center justify-center gap-1.5 h-9 px-4 text-xs font-bold rounded-xl border transition-colors whitespace-nowrap shrink-0 text-white bg-slate-900/90 border-slate-600 hover:border-white cursor-pointer"
              >
                <span>Contacto</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${contactoAbierto ? 'rotate-180' : ''}`} />
              </button>
              {contactoAbierto && (
                <div className="absolute right-0 top-full pt-2 w-64 z-50">
                  <div className="rounded-xl bg-[#091A32] border border-slate-700/90 shadow-2xl shadow-black/60 p-1.5 flex flex-col">
                    <a
                      href="/contacto"
                      onClick={(e) => handleLinkClick(e, '/contacto')}
                      className="px-3 py-2.5 rounded-lg hover:bg-slate-800/80 transition-colors"
                    >
                      <span className="block text-sm font-semibold text-white">Contactar a ventas</span>
                      <span className="block text-xs text-slate-400">Consultas, diagnósticos y proyectos nuevos</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => { setContactoAbierto(false); abrirSoporte(); }}
                      className="text-left px-3 py-2.5 rounded-lg hover:bg-slate-800/80 transition-colors cursor-pointer"
                    >
                      <span className="flex items-center gap-2 text-sm font-semibold text-emerald-300"><IconoSoporte className="w-4 h-4" /> Soporte técnico</span>
                      <span className="block text-xs text-slate-400">¿Ya sos cliente y algo no anda? Escribinos acá</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
            {/* La acción principal: pedir el diagnóstico inicial gratuito por WhatsApp (amarillo, el color del diagnóstico) */}
            <a
              href={whatsappWebLink(MENSAJE_DIAGNOSTICO)}
              onClick={(e) => { e.preventDefault(); abrirWhatsappWeb(MENSAJE_DIAGNOSTICO); }}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 h-9 px-4 text-xs font-bold rounded-xl border transition-colors whitespace-nowrap shrink-0 text-slate-950 bg-amber-400 border-amber-400 hover:bg-amber-300 hover:border-amber-300"
            >
              <span>Diagnóstico inicial gratuito</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-1 lg:hidden shrink-0">
            {/* Tema claro u oscuro, a la vista */}
            <BotonTema className="inline-flex items-center justify-center w-7 h-7 mt-1.5 rounded-lg border border-slate-700 bg-slate-900/90 text-slate-300 hover:text-white cursor-pointer shrink-0 [&>svg]:w-3.5 [&>svg]:h-3.5" />
            <a
              href={COLABORAR_FORM}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1 h-7 mt-1.5 px-1.5 text-[9.5px] max-[349px]:text-[8.5px] leading-[1.05] text-center font-bold border rounded-lg shrink-0 text-emerald-300 border-emerald-400/60"
            >
              <Users className="w-3 h-3 shrink-0" aria-hidden="true" />
              <span>Sumate a<br />colaborar</span>
            </a>
            <a
              href={whatsappWebLink(MENSAJE_DIAGNOSTICO)}
              onClick={(e) => { e.preventDefault(); abrirWhatsappWeb(MENSAJE_DIAGNOSTICO); }}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center h-7 mt-1.5 px-1.5 text-[9.5px] max-[349px]:text-[8.5px] leading-[1.05] text-center font-bold border rounded-lg shrink-0 text-slate-950 bg-amber-400 hover:bg-amber-300 border-amber-400"
            >
              Diagnóstico<br />inicial gratuito
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};
