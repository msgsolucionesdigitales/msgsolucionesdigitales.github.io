import { BillingModule } from '../../components/billing/BillingModule';
import { Combos } from '../../components/extra/Combos';
import { metaDe } from '../meta';

export const metadata = metaDe('/presupuesto');

export default function Pagina() {
  return <><Combos titulo="h1" /><BillingModule /></>;
}
