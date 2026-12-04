// Panel que aparece al tocar «Contratar…» o «Consultar por…»: la persona elige WhatsApp o el formulario.
import React, { useEffect, useRef, useState } from 'react';
import { FileText, MessageCircle, X } from 'lucide-react';
import { EVENTO_PANEL_CONTACTO, type PedidoContacto } from '../panelContacto';
import { whatsappLink } from '../data/contact';
import { consultarPor } from '../consulta';

export const PanelContacto: React.FC = () => {
  const [pedido, setPedido] = useState<PedidoContacto | null>(null);
  const primero = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const abrir = (e: Event) => setPedido((e as CustomEvent<PedidoContacto>).detail);
    window.addEventListener(EVENTO_PANEL_CONTACTO, abrir);
    return () => window.removeEventListener(EVENTO_PANEL_CONTACTO, abrir);
  }, []);

  useEffect(() => {
    if (!pedido) return;
    primero.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setPedido(null); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [pedido]);

  if (!pedido) return null;
  const opcion = 'flex items-center gap-3 w-full px-4 py-3.5 rounded-xl border text-left cursor-pointer transition-colors';
  return (
    <div className="fixed inset-0 z-[90] flex items-end sm:items-center justify-center p-3" role="dialog" aria-modal="true" aria-label="Elegí cómo escribirnos">
      <button type="button" aria-label="Cerrar" onClick={() => setPedido(null)} className="absolute inset-0 bg-black/60 cursor-default" />
      <div className="relative w-full max-w-sm rounded-2xl bg-[#0B1F3A] border border-slate-700 shadow-2xl p-5">
        <button type="button" onClick={() => setPedido(null)} aria-label="Cerrar" className="absolute top-3 right-3 p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 cursor-pointer">
          <X className="w-5 h-5" />
        </button>
        <p className="text-xs font-mono uppercase tracking-[0.16em] text-amber-300">¿Cómo querés escribirnos?</p>
        <h2 className="mt-1 pr-8 text-lg font-bold text-white leading-snug">{pedido.titulo}</h2>
        <div className="mt-4 space-y-2.5">
          <a
            ref={primero}
            href={whatsappLink(pedido.mensaje)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setPedido(null)}
            className={`${opcion} bg-accion-400 hover:bg-accion-300 border-accion-400 text-slate-950`}
          >
            <MessageCircle className="w-5 h-5 shrink-0" />
            <span><span className="block text-sm font-extrabold">WhatsApp</span><span className="block text-xs">Se abre el chat con el mensaje ya escrito.</span></span>
          </a>
          <button
            type="button"
            onClick={() => { const t = pedido.tema ?? 'otro'; setPedido(null); consultarPor(t); }}
            className={`${opcion} bg-slate-900 hover:bg-slate-800 border-slate-600 text-white`}
          >
            <FileText className="w-5 h-5 shrink-0 text-cyan-300" />
            <span><span className="block text-sm font-extrabold">Formulario</span><span className="block text-xs text-slate-300">Lo completás acá y lo mandás por e-mail o WhatsApp.</span></span>
          </button>
        </div>
      </div>
    </div>
  );
};
