// Áreas de servicio y su color de contraste: verde, celeste, amarillo y lila.
export type CategoriaId = 'automation' | 'software' | 'security' | 'brand';

export const CATEGORIAS: Record<CategoriaId, { nombre: string; hex: string }> = {
  automation: { nombre: 'Automatización e IA', hex: '#34D399' },
  software: { nombre: 'Software y web', hex: '#38BDF8' },
  security: { nombre: 'Diagnóstico y seguridad', hex: '#FBBF24' },
  brand: { nombre: 'Marca y anuncios', hex: '#A78BFA' },
};

// Primero el diagnóstico gratuito y la ciberseguridad; después el resto. La rueda y Servicios usan este orden.
export const ORDEN_CATEGORIAS: CategoriaId[] = ['security', 'automation', 'software', 'brand'];

/** Los cuatro colores, para repartir en listas que no tienen área. */
export const COLORES_CONTRASTE = (['automation', 'software', 'security', 'brand'] as CategoriaId[]).map((c) => CATEGORIAS[c].hex);
