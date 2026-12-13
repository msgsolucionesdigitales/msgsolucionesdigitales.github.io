import { AvesInicio, ContactoRapido, EquipoCorto, HeroCorto, PorQueElegirnos, ProductosInicio, QueHacemos, RoboticaCorta } from '../components/inicio/Inicio';
import { HowWeWorkSection } from '../components/HowWeWorkSection';
import { metaDe } from './meta';

export const metadata = metaDe('/');

// El inicio es un resumen corto; cada tema largo tiene su propia página.
export default function Inicio() {
  return (
    <>
      <HeroCorto />
      <QueHacemos />
      <PorQueElegirnos />
      <AvesInicio />
      <ProductosInicio />
      <RoboticaCorta />
      <HowWeWorkSection />
      <EquipoCorto />
      <ContactoRapido />
    </>
  );
}
