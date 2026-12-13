'use client';

// Formulario que se abre con «Consultar por un proyecto de robótica»: la persona elige qué le gustaría fabricar, cuenta lo que necesita y lo envía por WhatsApp o por e-mail con todo ya escrito.
import React, { useEffect, useRef, useState } from 'react';
import { Mail, MessageCircle, X } from 'lucide-react';
import { ventasMailto, whatsappLink } from '../data/contact';

export const EVENTO_ROBOTICA = 'msg-formulario-robotica';
export const abrirFormularioRobotica = () => window.dispatchEvent(new Event(EVENTO_ROBOTICA));

const OPCIONES = [
  { id: 'movil', titulo: 'Robot móvil', detalle: 'Con ruedas u orugas: que se desplace solo o a control remoto.' },
  { id: 'brazo', titulo: 'Brazo robótico', detalle: 'Para mover, sostener o acomodar piezas.' },
  { id: 'competencia', titulo: 'Robot de competencia', detalle: 'Sumo, seguidor de línea, carreras y otras categorías.' },
  { id: 'educativo', titulo: 'Robot educativo', detalle: 'Para escuelas, talleres o para aprender a programar.' },
  { id: 'automatizacion', titulo: 'Automatización de una máquina', detalle: 'Sensores, motores y el software que los maneja.' },
  { id: 'software', titulo: 'Solo el software', detalle: 'Ya tengo el robot o el equipo y necesito programarlo.' },
  { id: 'otro', titulo: 'Otra idea', detalle: 'Contanos abajo qué te gustaría fabricar.' },
];

export const FormularioRobotica: React.FC = () => {
  const [abierto, setAbierto] = useState(false);
  const [opcion, setOpcion] = useState('');
  const [nombre, setNombre] = useState('');
  const [detalle, setDetalle] = useState('');
  const [aviso, setAviso] = useState('');
  const cerrar = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const abrir = () => { setAbierto(true); setAviso(''); };
    window.addEventListener(EVENTO_ROBOTICA, abrir);
    return () => window.removeEventListener(EVENTO_ROBOTICA, abrir);
  }, []);
  useEffect(() => {
    if (!abierto) return;
    cerrar.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setAbierto(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [abierto]);

  if (!abierto) return null;
  const elegida = OPCIONES.find((o) => o.id === opcion);
  const mensaje = () =>
    `Hola MSG Soluciones Digitales, quiero consultar por un proyecto de robótica.\n` +
    `Me gustaría fabricar: ${elegida?.titulo ?? ''}\n` +
    (nombre.trim() ? `Nombre: ${nombre.trim()}\n` : '') +
    (detalle.trim() ? `Detalle: ${detalle.trim()}` : '');
  const enviar = (medio: 'whatsapp' | 'mail') => {
    if (!elegida) { setAviso('Elegí una de las opciones para poder enviar la consulta.'); return; }
    const url = medio === 'whatsapp' ? whatsappLink(mensaje()) : ventasMailto('Consulta por un proyecto de robótica', mensaje());
    window.open(url, '_blank', 'noopener');
    setAbierto(false);
  };
  const campo = 'w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400';

  return (
    <div className="fixed inset-0 z-[90] flex items-end sm:items-center justify-center p-3" role="dialog" aria-modal="true" aria-labelledby="titulo-robotica">
      <button type="button" aria-label="Cerrar" onClick={() => setAbierto(false)} className="absolute inset-0 bg-black/60 cursor-default" />
      <form
        id="formulario-robotica"
        onSubmit={(e) => { e.preventDefault(); enviar('whatsapp'); }}
        className="relative w-full max-w-lg max-h-[92vh] overflow-y-auto rounded-2xl bg-[#0B1F3A] border border-slate-700 shadow-2xl p-5 sm:p-6"
      >
        <button ref={cerrar} type="button" onClick={() => setAbierto(false)} aria-label="Cerrar" className="absolute top-3 right-3 p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 cursor-pointer">
          <X className="w-5 h-5" />
        </button>
        <p className="text-xs font-mono uppercase tracking-[0.16em] text-violet-300">Robótica</p>
        <h2 id="titulo-robotica" className="mt-1 pr-8 text-xl font-bold text-white leading-snug">Consultar por un proyecto de robótica</h2>
        <p className="mt-1 text-sm text-slate-400">Elegí qué te gustaría fabricar y contanos un poco. Diseñamos el software y, si vemos que es viable, también el hardware. El diagnóstico inicial es gratuito.</p>

        <fieldset className="mt-4">
          <legend className="text-sm font-semibold text-white">¿Qué te gustaría fabricar?</legend>
          <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-2">
            {OPCIONES.map((o) => (
              <label key={o.id} className={`flex items-start gap-3 px-3.5 py-3 rounded-xl border cursor-pointer transition-colors ${opcion === o.id ? 'border-violet-400 bg-violet-500/10' : 'border-slate-700 hover:border-slate-500'}`}>
                <input type="radio" name="tipo-robotica" value={o.id} checked={opcion === o.id} onChange={() => { setOpcion(o.id); setAviso(''); }} className="mt-1 accent-violet-500" />
                <span>
                  <span className="block text-sm font-bold text-white leading-snug">{o.titulo}</span>
                  <span className="block text-xs text-slate-400 leading-snug">{o.detalle}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <label className="mt-4 block">
          <span className="text-sm font-semibold text-white">Tu nombre o el de tu empresa <span className="font-normal text-slate-400">(opcional)</span></span>
          <input type="text" value={nombre} onChange={(e) => setNombre(e.target.value)} maxLength={80} autoComplete="name" className={`mt-1.5 ${campo}`} />
        </label>
        <label className="mt-3 block">
          <span className="text-sm font-semibold text-white">Contanos qué necesitás <span className="font-normal text-slate-400">(opcional)</span></span>
          <textarea value={detalle} onChange={(e) => setDetalle(e.target.value)} rows={3} maxLength={600} placeholder="Por ejemplo: qué tiene que hacer, dónde se va a usar, para cuándo lo necesitás." className={`mt-1.5 resize-none ${campo}`} />
        </label>

        {aviso && <p role="alert" className="mt-3 text-sm font-semibold text-rose-300">{aviso}</p>}

        <div className="mt-5 flex flex-wrap gap-2.5">
          <button type="submit" className="px-5 py-3 rounded-xl bg-accion-400 hover:bg-accion-300 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 cursor-pointer transition-colors">
            <MessageCircle className="w-4 h-4 fill-current" /> Enviar por WhatsApp
          </button>
          <button type="button" onClick={() => enviar('mail')} className="px-5 py-3 rounded-xl border border-slate-700 hover:border-cyan-400 hover:bg-slate-800/50 text-slate-200 font-semibold text-xs flex items-center justify-center gap-2 cursor-pointer transition-colors">
            <Mail className="w-4 h-4" /> Enviar por e-mail
          </button>
        </div>
      </form>
    </div>
  );
};
