// Áreas de servicio. En toda la web van con el azul de la marca (estilo institucional);
// sólo la rueda de servicios del inicio usa un color por área (CATEGORIAS_RUEDA).
export type CategoriaId = 'automation' | 'software' | 'security' | 'brand' | 'design';

// `hex` es el color para rellenos, bordes y puntos; `texto` es el mismo color, más oscuro, para letras e íconos sobre fondo claro.
export const CATEGORIAS: Record<CategoriaId, { nombre: string; hex: string; texto: string }> = {
  automation: { nombre: 'Automatización e IA', hex: '#5E93FF', texto: '#1C4CC0' },
  software: { nombre: 'Software y web', hex: '#5E93FF', texto: '#1C4CC0' },
  security: { nombre: 'Diagnóstico y ciberseguridad', hex: '#5E93FF', texto: '#1C4CC0' },
  brand: { nombre: 'Marca y anuncios', hex: '#5E93FF', texto: '#1C4CC0' },
  // Los asistentes digitales personalizados no son automatización: van en su propia área.
  design: { nombre: 'Asistentes digitales y animación web', hex: '#5E93FF', texto: '#1C4CC0' },
};

/** Sólo para la rueda de servicios: un color por área (verde, celeste, amarillo, lila y rosa). */
const COLOR_RUEDA: Record<CategoriaId, { hex: string; texto: string }> = {
  automation: { hex: '#34D399', texto: '#047857' },
  software: { hex: '#38BDF8', texto: '#0369A1' },
  security: { hex: '#FBBF24', texto: '#B45309' },
  brand: { hex: '#A78BFA', texto: '#6D28D9' },
  design: { hex: '#FB7185', texto: '#BE123C' },
};
export const CATEGORIAS_RUEDA = Object.fromEntries(
  (Object.keys(CATEGORIAS) as CategoriaId[]).map((c) => [c, { ...CATEGORIAS[c], ...COLOR_RUEDA[c] }]),
) as Record<CategoriaId, { nombre: string; hex: string; texto: string }>;

// Primero el diagnóstico gratuito y la ciberseguridad; después el resto. La rueda y Servicios usan este orden.
export const ORDEN_CATEGORIAS: CategoriaId[] = ['security', 'automation', 'software', 'brand', 'design'];

/** Los cinco colores, para repartir en listas que no tienen área. */
export const COLORES_CONTRASTE = (['automation', 'software', 'security', 'brand', 'design'] as CategoriaId[]).map((c) => CATEGORIAS[c].hex);

/** Un color para el tema claro y otro para el oscuro: el navegador usa el que corresponde al tema activo. */
export const dosTonos = (claro: string, oscuro: string): string => `light-dark(${claro}, ${oscuro})`;

/** El color de texto de un área: oscuro sobre tema claro, el original sobre tema oscuro. */
export const tintaDe = (hex: string): string =>
  dosTonos(Object.values(CATEGORIAS).find((c) => c.hex.toLowerCase() === hex.toLowerCase())?.texto ?? hex, hex);
