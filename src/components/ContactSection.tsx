'use client';

import React, { useEffect, useState } from 'react';
import { Mail, MessageCircle, Copy, Check, Sparkles, CornerRightDown, Linkedin, Instagram, Plus, X } from 'lucide-react';
import { CONTACT_EMAIL, VENTAS_EMAIL, REDES, whatsappLink, gmailPara, mailtoLink, COLABORAR_FORM } from '../data/contact';
import { temas, temaPorId, tomarTemaPendiente, EVENTO_TEMA } from '../consulta';
import { enfocarPrimero, limpiarNombre, nombreValido, MENSAJE_NOMBRE_INVALIDO, contactoValido, MENSAJE_CONTACTO_INVALIDO } from '../validacion';

// Palabras que ayudan a elegir el tema solo, mientras la persona escribe
const PALABRAS_TEMA: [string, string[]][] = [
  ['servicio-ecommerce', ['tienda', 'vender online', 'e-commerce', 'ecommerce', 'carrito']],
  ['servicio-aplicaciones-moviles', ['app', 'aplicación', 'aplicacion', 'celular']],
  ['servicio-crm', ['crm', 'seguimiento de clientes', 'base de clientes']],
  ['servicio-bots-whatsapp', ['whatsapp', 'bot', 'chatbot']],
  ['servicio-asistentes', ['asistente', 'personaje', 'mascota']],
  ['servicio-campanas-ads', ['campaña', 'campana', 'publicidad', 'anuncio', 'ads', 'instagram', 'facebook', 'google']],
  ['servicio-identidad-marca', ['logo', 'identidad', 'colores de la marca']],
  ['servicio-estrategia-marca', ['marca', 'estrategia', 'posicionamiento']],
  ['servicio-ciberseguridad', ['segur', 'ciberseguridad', 'ciber', 'hacke', 'virus', 'contraseña', 'ataque']],
  ['servicio-automatizacion', ['automat', 'turno', 'reserva', 'planilla', 'excel', 'formulario', 'reporte', 'factura', 'carga de datos', 'integr']],
  ['diagnostico', ['diagnóstico', 'diagnostico', 'no sé qué', 'no se que']],
  ['producto-golondrina', ['golondrina', 'máquina', 'maquina', 'planta', 'cámara de frío', 'camara de frio', 'sensor']],
  ['producto-chaja', ['chajá', 'chaja']],
  ['presupuesto', ['presupuesto', 'precio', 'cuánto cuesta', 'cuanto cuesta', 'cotiz']],
];

// La palabra clave tiene que empezar una palabra del texto: "app" no puede matchear "whatsapp"
// (elegía "Aplicaciones móviles" cuando alguien pedía un bot de WhatsApp).
const escaparRegex = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const contienePalabra = (texto: string, palabra: string) => new RegExp(`(^|[^\\p{L}\\p{N}])${escaparRegex(palabra)}`, 'u').test(texto);

const DEFAULT_MESSAGE = "Hola, queremos contarles del problema que tenemos en nuestro negocio para que nos puedan orientar en una solución";
const WHATSAPP_NUMBERS = [
  "5493413130336"
];

// Función para seleccionar al azar uno de los dos números
const getRandomWhatsAppNumber = (): string => {
  const randomIndex = Math.floor(Math.random() * WHATSAPP_NUMBERS.length);
  return WHATSAPP_NUMBERS[randomIndex];
};

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    mensaje: '',
  });
  // Temas elegidos (pueden ser varios). El selector de temas, con sus mensajes ya escritos, no se muestra
  // hasta que la persona lo pide; después puede «Agregar otra consulta» para sumar más temas.
  const [elegidos, setElegidos] = useState<string[]>([]);
  const [selectorAbierto, setSelectorAbierto] = useState(false);
  const [grupoAbierto, setGrupoAbierto] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState<string | null>(null);
  const tema = elegidos[0] ?? '';

  // El mensaje que corresponde a los temas elegidos: con uno, el texto de ese tema; con varios, la lista.
  const mensajeDe = (ids: string[]) => {
    const ts = ids.map((id) => temaPorId(id)).filter((t): t is NonNullable<typeof t> => !!t);
    if (ts.length === 0) return '';
    if (ts.length === 1) return ts[0].mensaje;
    return `Hola, quiero consultar por varias cosas:\n${ts.map((t) => `• ${t.etiqueta}`).join('\n')}\nQuisiera que me confirmen si están disponibles. Mi negocio es: `;
  };

  // Si la persona escribe sin elegir tema, lo elegimos solos según lo que escribe.
  const [temaAuto, setTemaAuto] = useState(false);
  const escribirMensaje = (texto: string) => {
    setFormData((f) => ({ ...f, mensaje: texto }));
    if (elegidos.length && !temaAuto) return; // eligió temas a mano: no los tocamos
    const t = texto.toLowerCase();
    const hallado = PALABRAS_TEMA.find(([, palabras]) => palabras.some((p) => contienePalabra(t, p)));
    if (hallado) {
      setElegidos([hallado[0]]);
      setTemaAuto(true);
    }
  };

  // Cambiar los temas reescribe el mensaje solo si la persona no lo había tocado.
  const ponerTemas = (nuevos: string[]) => {
    const anteriores = temaAuto ? [] : elegidos;
    setTemaAuto(false);
    setElegidos(nuevos);
    setFormData((f) => (f.mensaje.trim() === '' || f.mensaje === mensajeDe(anteriores) ? { ...f, mensaje: mensajeDe(nuevos) } : f));
  };
  const agregarTema = (id: string) => ponerTemas((temaAuto ? [] : elegidos).includes(id) ? elegidos : [...(temaAuto ? [] : elegidos), id]);
  const quitarTema = (id: string) => ponerTemas(elegidos.filter((x) => x !== id));
  // Llegar desde un botón «Consultar por…» deja ese único tema, con su mensaje.
  const elegirTema = (id: string) => {
    setTemaAuto(false);
    setElegidos([id]);
    setFormData((f) => ({ ...f, mensaje: temaPorId(id)?.mensaje ?? '' }));
  };

  // Si se llegó desde un botón "Consultar por…", el tema ya viene elegido.
  useEffect(() => {
    const inicial = tomarTemaPendiente();
    if (inicial) elegirTema(inicial);
    const onTema = (e: Event) => {
      tomarTemaPendiente();
      elegirTema((e as CustomEvent<string>).detail);
    };
    window.addEventListener(EVENTO_TEMA, onTema);
    return () => window.removeEventListener(EVENTO_TEMA, onTema);
  }, []);

  const etiquetasTemas = elegidos.map((id) => temaPorId(id)?.etiqueta).filter((x): x is string => !!x);
  const grupos = temas().reduce<Record<string, ReturnType<typeof temas>>>((acc, t) => {
    (acc[t.grupo] ||= []).push(t);
    return acc;
  }, {});
  // Después de enviar queda el aviso con el respaldo de Gmail (por si no hay programa de correo).
  const [gmailRespaldo, setGmailRespaldo] = useState<string | null>(null);

  const handleCopyEmail = (email: string) => {
    navigator.clipboard?.writeText(email).catch(() => {});
    setCopiedEmail(email);
    setTimeout(() => setCopiedEmail(null), 2000);
  };

  // El navegador a veces autocompleta el campo de nombre con el e-mail.
  // Si pasa, lo usamos como e-mail y no lo mostramos como nombre del negocio.
  const camposLimpios = () => {
    const nombre = formData.nombre.trim();
    const email = formData.email.trim();
    if (nombre.includes('@')) {
      return { nombre: '', email: email || nombre };
    }
    return { nombre, email };
  };

  // El mensaje es obligatorio; nombre y e-mail no (por WhatsApp ya llega el número),
  // pero si escribe un e-mail tiene que ser válido para poder responderle.
  const [errores, setErrores] = useState<{ nombre?: string; email?: string; mensaje?: string }>({});
  const validar = () => {
    const { nombre, email } = camposLimpios();
    const nuevos: typeof errores = {};
    if (!nombre) nuevos.nombre = 'Escribí tu nombre o el de tu negocio.';
    else if (!nombreValido(nombre)) nuevos.nombre = MENSAJE_NOMBRE_INVALIDO;
    // E-mail o celular: uno de los dos es obligatorio (para poder responderte).
    if (!email) nuevos.email = 'Dejanos tu e-mail o tu celular para poder responderte.';
    else if (!contactoValido(email)) nuevos.email = MENSAJE_CONTACTO_INVALIDO;
    if (!formData.mensaje.trim()) nuevos.mensaje = 'Contanos qué necesitás para poder enviar la consulta.';
    setErrores(nuevos);
    enfocarPrimero([nuevos.nombre && 'contacto-nombre', nuevos.email && 'contacto-email', nuevos.mensaje && 'contacto-mensaje'].filter(Boolean) as string[]);
    return Object.keys(nuevos).length === 0;
  };

  const handleSendFormWhatsApp = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!validar()) return;
    const targetNumber = getRandomWhatsAppNumber();
    const { nombre, email } = camposLimpios();
    const nameStr = nombre ? `• *Nombre o Negocio:* ${nombre}\n` : '';
    const emailStr = email ? `• *Contacto (e-mail o celular):* ${email}\n` : '';
    const msgStr = formData.mensaje.trim() || DEFAULT_MESSAGE;
    
    const temasStr = etiquetasTemas.length ? `• *Tema${etiquetasTemas.length > 1 ? 's' : ''}:* ${etiquetasTemas.join(', ')}\n` : '';
    const formattedText = `Hola equipo de MSG Soluciones Digitales,\n\n${nameStr}${emailStr}${temasStr}• *Consulta:* ${msgStr}`;
    const waUrl = `https://wa.me/${targetNumber}?text=${encodeURIComponent(formattedText)}`;
    window.open(waUrl, '_blank');
  };

  const handleSendFormEmail = (e: React.FormEvent | React.MouseEvent) => {
    e.preventDefault();
    if (!validar()) return;
    const { nombre, email } = camposLimpios();
    const messageText = formData.mensaje.trim() || DEFAULT_MESSAGE;

    // Solo se incluyen los datos que la persona completó.
    const etiquetaTema = etiquetasTemas.length > 1 ? `${etiquetasTemas.length} temas` : etiquetasTemas[0];
    const subject = `${etiquetaTema ? `Consulta: ${etiquetaTema}` : 'Consulta desde la web'}${nombre ? ` - ${nombre}` : ''} - MSG Soluciones Digitales`;
    const datos = [nombre && `Nombre / Empresa: ${nombre}`, email && `Contacto (e-mail o celular): ${email}`, etiquetasTemas.length > 0 && `Tema${etiquetasTemas.length > 1 ? 's' : ''}: ${etiquetasTemas.join(', ')}`].filter(Boolean).join('\n');
    const bodyText = `Hola equipo de MSG Soluciones Digitales,\n\n${datos ? `${datos}\n\n` : ''}${messageText}`;

    window.open(mailtoLink(CONTACT_EMAIL, subject, bodyText), '_blank', 'noopener');
    setGmailRespaldo(gmailPara(CONTACT_EMAIL, subject, bodyText));
  };

  return (
    <section id="contacto" className="scroll-mt-12 sm:scroll-mt-16 py-5 sm:py-6 bg-transparent border-t border-slate-800/50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-6 lg:gap-10 items-start">

          {/* Izquierda: el mensaje y los canales directos */}
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-amber-400 mb-2">Contacto</p>
            <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-tight leading-tight">Hablemos</h1>
            <p className="mt-2 text-base text-slate-300 leading-snug">
              Contanos qué querés resolver. Te orientamos sin costo.
            </p>
            {/* En el celular: un botón de WhatsApp y el formulario. La lista de redes queda para pantallas grandes. */}
            <a href={whatsappLink(DEFAULT_MESSAGE)} target="_blank" rel="noopener noreferrer" className="lg:hidden mt-4 w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl boton-verde font-bold">
              <MessageCircle className="w-5 h-5" /> Contactar por WhatsApp
            </a>
            <ul className="hidden lg:block mt-6 rounded-2xl border border-slate-700 bg-slate-950 divide-y divide-slate-800 overflow-hidden">
              <li>
                <a href={whatsappLink(DEFAULT_MESSAGE)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 px-4 py-3.5 hover:bg-slate-900">
                  <MessageCircle className="w-5 h-5 text-amber-400 shrink-0" />
                  <span className="flex-1 text-sm font-bold text-white">WhatsApp</span>
                  <span className="text-xs text-slate-400">Abrir chat →</span>
                </a>
              </li>
              <li className="flex items-center gap-3 px-4 py-3.5">
                <Mail className="w-5 h-5 text-amber-400 shrink-0" />
                <a href={mailtoLink(VENTAS_EMAIL, 'Consulta - MSG Soluciones Digitales', '')} target="_blank" rel="noopener noreferrer" className="flex-1 min-w-0 text-sm font-bold text-white break-all hover:underline">{VENTAS_EMAIL}</a>
                <button type="button" onClick={() => handleCopyEmail(VENTAS_EMAIL)} aria-label="Copiar el e-mail" className="shrink-0 inline-flex items-center gap-1 text-xs text-slate-400 hover:text-white cursor-pointer">
                  {copiedEmail === VENTAS_EMAIL ? <><Check className="w-3.5 h-3.5" /> Copiado</> : <><Copy className="w-3.5 h-3.5" /> Copiar</>}
                </button>
              </li>
              <li>
                <a href={REDES.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 px-4 py-3.5 hover:bg-slate-900">
                  <Instagram className="w-5 h-5 text-amber-400 shrink-0" />
                  <span className="flex-1 text-sm font-bold text-white">Instagram</span>
                  <span className="text-xs text-slate-400">@msgsolucionesdigitales →</span>
                </a>
              </li>
              <li>
                <a href={REDES.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 px-4 py-3.5 hover:bg-slate-900">
                  <Linkedin className="w-5 h-5 text-amber-400 shrink-0" />
                  <span className="flex-1 text-sm font-bold text-white">LinkedIn</span>
                  <span className="text-xs text-slate-400">Ver página →</span>
                </a>
              </li>
            </ul>
            {/* Para quien quiere sumarse al equipo (compu: debajo de los canales) */}
            <a href={COLABORAR_FORM} target="_blank" rel="noopener noreferrer" className="hidden lg:flex mt-4 items-center justify-between gap-3 px-4 py-3 rounded-2xl border border-slate-700 bg-slate-950 hover:border-amber-400/60">
              <span><span className="block text-sm font-bold text-amber-300">Sumate a colaborar</span><span className="block text-xs text-slate-400">¿Querés ser parte del equipo? Completá el formulario.</span></span>
              <span className="text-xs text-slate-400" aria-hidden="true">Abrir →</span>
            </a>
          </div>

          {/* Derecha: el formulario */}
          <div id="consulta-directa" className="p-5 sm:p-7 rounded-3xl bg-slate-950 border border-slate-700 scroll-mt-24 sm:scroll-mt-28">
            <h2 className="text-lg font-bold text-white">O dejanos tu consulta</h2>
            <p className="text-sm text-slate-400 mb-4">Escribí tu mensaje o, si preferís, elegí un tema y el mensaje se escribe solo.</p>

          {/* method="post" + noValidate: el envío es sólo por JS (validar() en cada botón). Con GET,
              si el JS fallara, nombre, e-mail y mensaje quedarían en la URL, el historial y los logs. */}
          <form method="post" noValidate onSubmit={handleSendFormEmail} className="space-y-5" data-sin-asistente>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="contacto-nombre" className="block text-xs font-mono text-slate-300 mb-2">
                  Tu Nombre o Negocio <span className="text-rose-300">*</span>
                </label>
                <input
                  id="contacto-nombre"
                  name="nombre"
                  type="text"
                  autoComplete="organization"
                  placeholder="Ej. Distribuidora Santa Fe / Carlos"
                  value={formData.nombre}
                  onChange={(e) => {
                    setFormData({ ...formData, nombre: limpiarNombre(e.target.value) });
                    if (errores.nombre) setErrores((er) => ({ ...er, nombre: undefined }));
                  }}
                  required
                  aria-invalid={errores.nombre ? true : undefined}
                  aria-describedby={errores.nombre ? 'contacto-nombre-error' : undefined}
                  className={`w-full px-4 py-3 rounded-xl bg-slate-950/90 border ${errores.nombre ? 'border-rose-500' : 'border-slate-800'} text-white placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-500 transition-colors`}
                />
                {errores.nombre && <p id="contacto-nombre-error" className="mt-1.5 text-xs text-rose-300">{errores.nombre}</p>}
              </div>

              <div>
                <label htmlFor="contacto-email" className="block text-xs font-mono text-slate-300 mb-2">
                  Tu e-mail o celular <span className="text-rose-300">*</span>
                </label>
                <input
                  id="contacto-email"
                  name="email"
                  type="text"
                  inputMode="email"
                  autoComplete="email"
                  required
                  placeholder="nombre@negocio.com o tu celular"
                  value={formData.email}
                  onChange={(e) => {
                    setFormData({ ...formData, email: e.target.value });
                    if (errores.email) setErrores((er) => ({ ...er, email: undefined }));
                  }}
                  aria-invalid={errores.email ? true : undefined}
                  aria-describedby={errores.email ? 'contacto-email-error' : undefined}
                  className={`w-full px-4 py-3 rounded-xl bg-slate-950/90 border ${errores.email ? 'border-rose-500' : 'border-slate-800'} text-white placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-500 transition-colors`}
                />
                {errores.email && <p id="contacto-email-error" className="mt-1.5 text-xs text-rose-300">{errores.email}</p>}
              </div>
            </div>

            <div>
              <label htmlFor="contacto-tema" className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-300 mb-2">
                ¿Sobre qué querés consultar?
                {temaAuto && <span className="font-sans px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/40 text-emerald-300">Lo elegimos según tu mensaje</span>}
              </label>
              {/* Elegir el motivo con botones (más rápido que un desplegable largo): primero el tipo y después el tema. */}
              <div id="contacto-tema" role="group" aria-label="Motivo de la consulta" className="space-y-2">
                {/* Temas ya elegidos: cada uno se puede quitar */}
                {elegidos.length > 0 && (
                  <ul className="flex flex-wrap gap-1.5" aria-label="Temas elegidos">
                    {elegidos.map((id) => (
                      <li key={id} className="inline-flex items-center gap-1 pl-2.5 pr-1 py-1 rounded-lg border border-cyan-400 bg-cyan-400/15 text-xs font-semibold text-cyan-200">
                        {temaPorId(id)?.etiqueta}
                        <button type="button" onClick={() => quitarTema(id)} aria-label={`Quitar ${temaPorId(id)?.etiqueta}`} className="p-0.5 rounded hover:bg-cyan-400/20 cursor-pointer">
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
                {/* El selector no aparece hasta que se pide */}
                {!selectorAbierto ? (
                  <button
                    type="button"
                    onClick={() => setSelectorAbierto(true)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-slate-700 bg-slate-950/80 text-xs font-semibold text-slate-200 hover:border-cyan-500/60 cursor-pointer transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" /> {elegidos.length > 0 && !temaAuto ? 'Agregar otra consulta' : 'Elegir un tema (mensaje ya escrito)'}
                  </button>
                ) : (
                  <div className="space-y-2 p-2.5 rounded-xl bg-slate-950/60 border border-slate-800">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {Object.keys(grupos).map((g) => (
                        <button
                          key={g}
                          type="button"
                          onClick={() => setGrupoAbierto((v) => (v === g ? null : g))}
                          aria-expanded={grupoAbierto === g}
                          className={`px-3 py-1.5 rounded-full border text-xs font-semibold cursor-pointer transition-colors ${grupoAbierto === g ? 'bg-cyan-400 text-slate-950 border-cyan-400' : 'bg-slate-950/80 border-slate-700 text-slate-200 hover:border-cyan-500/60'}`}
                        >
                          {g === 'Otros' ? 'Otras consultas' : g}
                        </button>
                      ))}
                      <button type="button" onClick={() => { setSelectorAbierto(false); setGrupoAbierto(null); }} className="ml-auto text-xs text-slate-400 underline underline-offset-2 hover:text-white cursor-pointer">Cerrar</button>
                    </div>
                    {grupoAbierto && (
                      <div className="flex flex-wrap gap-1.5">
                        {grupos[grupoAbierto].map((t) => (
                          <button
                            key={t.id}
                            type="button"
                            onClick={() => {
                              agregarTema(t.id);
                              setGrupoAbierto(null);
                              setSelectorAbierto(false);
                            }}
                            className={`px-2.5 py-1 rounded-lg border text-xs cursor-pointer transition-colors ${elegidos.includes(t.id) ? 'bg-cyan-400/15 border-cyan-400 text-cyan-200' : 'border-slate-700 text-slate-300 hover:border-cyan-500/60 hover:text-white'}`}
                          >
                            {t.etiqueta}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label htmlFor="contacto-mensaje" className="block text-xs font-mono text-slate-300">
                  Tu mensaje
                </label>
              </div>
              <textarea
                id="contacto-mensaje"
                name="mensaje"
                rows={4}
                value={formData.mensaje}
                onChange={(e) => {
                  escribirMensaje(e.target.value);
                  if (errores.mensaje) setErrores((er) => ({ ...er, mensaje: undefined }));
                }}
                placeholder="Contanos qué situación o proceso necesitás resolver en tu negocio..."
                aria-invalid={errores.mensaje ? true : undefined}
                aria-describedby={errores.mensaje ? 'contacto-mensaje-error' : undefined}
                className={`w-full px-4 py-3 rounded-xl bg-slate-950/90 border ${errores.mensaje ? 'border-rose-500' : 'border-slate-800'} text-white placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-500 transition-colors leading-relaxed`}
                required
              />
              {errores.mensaje && <p id="contacto-mensaje-error" className="mt-1.5 text-xs text-rose-300">{errores.mensaje}</p>}
            </div>

            {/* : deja lugar al botón flotante del asistente (abajo a la derecha), que tapaba «Enviar por e-mail». */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-3 pt-2 ">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={handleSendFormWhatsApp}
                  className="px-5 py-3 rounded-xl boton-verde font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer"
                  title="Abre WhatsApp con tu nombre, e-mail y consulta pre-cargados"
                >
                  <MessageCircle className="w-4 h-4 fill-current" />
                  <span>Enviar por WhatsApp</span>
                </button>

                <button
                  type="button"
                  onClick={handleSendFormEmail}
                  className="px-5 py-3 rounded-xl border border-slate-700 hover:border-cyan-400 hover:bg-slate-800/50 text-slate-200 font-semibold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer"
                  title="Abre Gmail con tu nombre, e-mail y consulta pre-cargados"
                >
                  <Mail className="w-4 h-4" />
                  <span>Enviar por e-mail</span>
                </button>
              </div>
            </div>

            {gmailRespaldo && (
              <p role="status" className="text-xs text-slate-300 text-right ">
                Se abrió Gmail en otra pestaña con tu consulta.{' '}
                <a href={gmailRespaldo} target="_blank" rel="noopener noreferrer" className="text-cyan-300 underline underline-offset-4">
                  ¿No se abrió? Tocá acá
                </a>
                .
              </p>
            )}

          </form>
          </div>
          {/* En el celular va debajo del formulario */}
          <a href={COLABORAR_FORM} target="_blank" rel="noopener noreferrer" className="lg:hidden flex items-center justify-between gap-3 px-4 py-3 rounded-2xl border border-slate-700 bg-slate-950">
            <span><span className="block text-sm font-bold text-amber-300">Sumate a colaborar</span><span className="block text-xs text-slate-400">¿Querés ser parte del equipo? Completá el formulario.</span></span>
            <span className="text-xs text-slate-400" aria-hidden="true">Abrir →</span>
          </a>
        </div>
      </div>
    </section>
  );
};
