// Áreas de servicio. Antes cada una tenía su color (verde, celeste, amarillo, lila y rosa); ahora todas usan
// el azul de la marca, para que el sitio se vea más institucional.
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

// Primero el diagnóstico gratuito y la ciberseguridad; después el resto. La rueda y Servicios usan este orden.
export const ORDEN_CATEGORIAS: CategoriaId[] = ['security', 'automation', 'software', 'brand', 'design'];

/** Los cinco colores, para repartir en listas que no tienen área. */
export const COLORES_CONTRASTE = (['automation', 'software', 'security', 'brand', 'design'] as CategoriaId[]).map((c) => CATEGORIAS[c].hex);

/** Un color para el tema claro y otro para el oscuro: el navegador usa el que corresponde al tema activo. */
export const dosTonos = (claro: string, oscuro: string): string => `light-dark(${claro}, ${oscuro})`;

/** El color de texto de un área: oscuro sobre tema claro, el original sobre tema oscuro. */
export const tintaDe = (hex: string): string =>
  dosTonos(Object.values(CATEGORIAS).find((c) => c.hex.toLowerCase() === hex.toLowerCase())?.texto ?? hex, hex);
