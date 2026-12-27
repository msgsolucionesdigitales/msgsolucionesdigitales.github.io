// Qué equipo se muestra en el visor 3D de /productos cuando se llega desde otro botón.
// Se conserva en memoria y en sessionStorage para no perder la selección al cambiar de página.
export type Equipo3D = 'golondrina' | 'colibri';
let pendiente: Equipo3D | null = null;
const CLAVE_EQUIPO_3D = 'msg-equipo-3d-pendiente';
export const EVENTO_EQUIPO_3D = 'ver-equipo-3d';

export const elegirEquipo3D = (equipo: Equipo3D) => {
  pendiente = equipo;
  try { window.sessionStorage.setItem(CLAVE_EQUIPO_3D, equipo); } catch { /* memoria como alternativa */ }
  window.dispatchEvent(new CustomEvent(EVENTO_EQUIPO_3D, { detail: equipo }));
};

export const tomarEquipo3D = () => {
  let equipo = pendiente;
  pendiente = null;
  try {
    const guardado = window.sessionStorage.getItem(CLAVE_EQUIPO_3D);
    if (guardado === 'golondrina' || guardado === 'colibri') equipo = guardado;
    window.sessionStorage.removeItem(CLAVE_EQUIPO_3D);
  } catch { /* sessionStorage no disponible */ }
  return equipo;
};
