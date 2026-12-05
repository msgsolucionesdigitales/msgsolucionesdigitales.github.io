import type { Metadata } from 'next';
import { NoEncontrada } from '../components/NoEncontrada';
import { TITULO_NO_ENCONTRADA } from '../data/paginas';

// Se exporta como 404.html: GitHub Pages lo sirve con código 404 para cualquier dirección inexistente.
// Next ya le agrega noindex: Google no lo confunde con una página real.
export const metadata: Metadata = {
  title: { absolute: TITULO_NO_ENCONTRADA },
  description: 'La página que buscás no existe.',
};

export default function NoExiste() {
  return <NoEncontrada />;
}
