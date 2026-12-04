// Abre el panel «¿Cómo querés escribirnos?» (WhatsApp o formulario) desde cualquier botón.
export const EVENTO_PANEL_CONTACTO = 'abrir-panel-contacto';
export interface PedidoContacto {
  /** Qué está pidiendo la persona, para el título del panel. */
  titulo: string;
  /** Mensaje que ya va escrito si elige WhatsApp. */
  mensaje: string;
  /** Tema con el que se abre el formulario (ver consulta.ts). */
  tema?: string;
}
export const elegirContacto = (p: PedidoContacto) => window.dispatchEvent(new CustomEvent(EVENTO_PANEL_CONTACTO, { detail: p }));
