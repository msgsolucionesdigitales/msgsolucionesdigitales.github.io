import type { Metadata } from 'next';
import { ATAJOS, hrefDe } from '../../rutasDatos';
import { metaDe } from '../meta';
import { IrAlAtajo } from './IrAlAtajo';

// Direcciones cortas para QR y redes (/golondrina, /combos…). Cada una se exporta como su propio
// HTML (responde 200), con los datos y el canonical de la página real, y lleva a la sección.
// Cualquier otra dirección de un solo tramo da 404.
export const dynamicParams = false;

export const generateStaticParams = () => Object.keys(ATAJOS).map((a) => ({ atajo: a.slice(1) }));

const destinoDe = (atajo: string) => ATAJOS[`/${atajo}`];

export const generateMetadata = async ({ params }: { params: Promise<{ atajo: string }> }): Promise<Metadata> => {
  const [ruta] = destinoDe((await params).atajo);
  return metaDe(ruta);
};

export default async function Atajo({ params }: { params: Promise<{ atajo: string }> }) {
  const [ruta, seccion] = destinoDe((await params).atajo);
  return <IrAlAtajo ruta={ruta} seccion={seccion} href={hrefDe(ruta, seccion)} />;
}
