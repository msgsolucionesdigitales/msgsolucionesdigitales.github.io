// Áreas de servicio y su color de contraste: verde, celeste, amarillo, lila y rosa.
export type CategoriaId = 'automation' | 'software' | 'security' | 'brand' | 'design';

// `hex` es el color para rellenos, bordes y puntos; `texto` es el mismo color, más oscuro, para letras e íconos sobre fondo claro.
export const CATEGORIAS: Record<CategoriaId, { nombre: string; hex: string; texto: string }> = {
  automation: { nombre: 'Automatización e IA', hex: '#34D399', texto: '#047857' },
  software: { nombre: 'Software y web', hex: '#38BDF8', texto: '#0369A1' },
  security: { nombre: 'Diagnóstico y ciberseguridad', hex: '#FBBF24', texto: '#B45309' },
  brand: { nombre: 'Marca y anuncios', hex: '#A78BFA', texto: '#6D28D9' },
  // Los asistentes digitales personalizados no son automatización: van en su propia área.
  design: { nombre: 'Asistentes digitales y animación web', hex: '#FB7185', texto: '#BE123C' },
};

// Primero el diagnóstico gratuito y la ciberseguridad; después el resto. La rueda y Servicios usan este orden.
export const ORDEN_CATEGORIAS: CategoriaId[] = ['security', 'automation', 'software', 'brand', 'design'];

/** Los cinco colores, para repartir en listas que no tienen área. */
export const COLORES_CONTRASTE = (['automation', 'software', 'security', 'brand', 'design'] as CategoriaId[]).map((c) => CATEGORIAS[c].hex);

/** Un color para el tema claro y otro para el oscuro: el navegador usa el que corresponde al tema activo. */
export const dosTonos = (claro: string, oscuro: string): string => `light-dark(${claro}, ${oscuro})`;

/** El color de texto de un área: oscuro sobre tema claro, el original sobre tema oscuro. */
export const tintaDe = (hex: string): string =>
  dosTonos(Object.values(CATEGORIAS).find((c) => c.hex.toLowerCase() === hex.toLowerCase())?.texto ?? hex, hex);
