import { ProductosPropios } from '../../components/ProductosPropios';
import { metaDe } from '../meta';

export const metadata = metaDe('/productos');

export default function Pagina() {
  return <ProductosPropios />;
}
