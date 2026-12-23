import type { Metadata } from 'next';
import { PAGINAS_SERVICIOS, paginaDeServicio, urlServicio } from '../../../data/serviciosPaginas';
import { SITIO } from '../../../data/paginas';
import { PaginaServicioVista } from '../../../components/PaginaServicio';

// Una página por servicio (/servicios/software-a-medida/, /servicios/bots-de-whatsapp/…), cada una
// con su título, su descripción y su texto: así Google puede mostrar la página justa para cada búsqueda.
export const dynamicParams = false;

export const generateStaticParams = () => PAGINAS_SERVICIOS.map((p) => ({ slug: p.slug }));

export const generateMetadata = async ({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> => {
  const p = paginaDeServicio((await params).slug)!;
  const title = `${p.titulo} | MSG Soluciones Digitales`;
  const url = urlServicio(p.slug);
  return {
    title: { absolute: title },
    description: p.descripcion,
    alternates: { canonical: url },
    openGraph: { title, description: p.descripcion, url, type: 'website', locale: 'es_AR', siteName: 'MSG Soluciones Digitales', images: [{ url: '/og-image.jpg', width: 1200, height: 630 }] },
    twitter: { card: 'summary_large_image', title, description: p.descripcion, images: ['/og-image.jpg'] },
  };
};

export default async function Pagina({ params }: { params: Promise<{ slug: string }> }) {
  const p = paginaDeServicio((await params).slug)!;
  // Datos para Google: qué servicio es, quién lo presta y dónde está la página dentro del sitio.
  const datos = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: p.h1,
      description: p.descripcion,
      url: urlServicio(p.slug),
      provider: { '@type': 'ProfessionalService', name: 'MSG Soluciones Digitales', url: `${SITIO}/` },
      areaServed: [{ '@type': 'Country', name: 'Argentina' }, { '@type': 'Place', name: 'Latinoamérica' }],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${SITIO}/` },
        { '@type': 'ListItem', position: 2, name: 'Servicios', item: `${SITIO}/servicios/` },
        { '@type': 'ListItem', position: 3, name: p.h1, item: urlServicio(p.slug) },
      ],
    },
  ];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(datos) }} />
      <PaginaServicioVista slug={p.slug} />
    </>
  );
}
