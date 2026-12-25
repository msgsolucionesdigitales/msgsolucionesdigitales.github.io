import { metaDe } from '../meta';
import { ProductosPropios } from '../../components/ProductosPropios';
import { PortfolioSection } from '../../components/PortfolioSection';

export const metadata = metaDe('/productos');

// Todo lo que ya está hecho, en un solo lugar: los productos propios (Golondrina, CHAJÁ, Mostrador)
// y los sistemas que adaptamos a cada negocio.
export default function Pagina() {
  return <><ProductosPropios /><PortfolioSection /></>;
}
