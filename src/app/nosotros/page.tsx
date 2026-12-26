// Quiénes somos incluye Cómo trabajamos.
import { AboutSection } from '../../components/AboutSection';
import { HowWeWorkSection } from '../../components/HowWeWorkSection';
import { metaDe } from '../meta';

export const metadata = metaDe('/nosotros');

export default function Pagina() {
  return <><AboutSection /><HowWeWorkSection /></>;
}
