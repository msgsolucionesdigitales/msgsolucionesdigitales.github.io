import type { Metadata } from 'next';
import { urlDe } from '../../data/paginas';
import { Redirigir } from '../../components/Redirigir';

// «Sistemas» ahora es parte de Productos. Esta dirección se conserva para los enlaces viejos
// y lleva a la sección; a los buscadores se les indica la dirección nueva.
export const metadata: Metadata = {
  title: 'Sistemas para tu negocio',
  alternates: { canonical: urlDe('/productos') },
  robots: { index: false, follow: true },
};

export default function Pagina() {
  return <Redirigir a="/productos/#proyectos" />;
}
