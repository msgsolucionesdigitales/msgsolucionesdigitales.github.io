import type { Metadata, Viewport } from 'next';
import { JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import { Marco } from '../components/Marco';
import { DESCRIPCION_INICIO, SITIO, TITULO_INICIO } from '../data/paginas';
import '../index.css';

// Las fuentes se descargan al compilar y se sirven desde el propio sitio:
// sin pedido a Google en cada visita y sin salto de letra al cargar.
const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], weight: ['300', '400', '500', '600', '700', '800'], variable: '--fuente-jakarta', display: 'swap' });
const jetbrains = JetBrains_Mono({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--fuente-jetbrains', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(SITIO),
  title: TITULO_INICIO,
  description: DESCRIPCION_INICIO,
  icons: { icon: '/favicon.png' },
  openGraph: {
    type: 'website',
    locale: 'es_AR',
    siteName: 'MSG Soluciones Digitales',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image', images: ['/og-image.jpg'] },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#0B1F3A',
};

// Datos de la empresa para Google (ficha de negocio en los resultados).
const DATOS_EMPRESA = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'MSG Soluciones Digitales',
  url: `${SITIO}/`,
  logo: `${SITIO}/msg-logo.svg`,
  image: `${SITIO}/og-image.jpg`,
  description: 'Automatización inteligente, ciberseguridad, robótica a medida, electrónica y machine learning para empresas y la agroindustria.',
  email: 'msgsolucionesdigitales@gmail.com',
  telephone: ['+54 9 341 313-0336'],
  address: { '@type': 'PostalAddress', addressLocality: 'Rosario', addressRegion: 'Santa Fe', addressCountry: 'AR' },
  areaServed: 'AR',
  priceRange: '$$',
  sameAs: ['https://www.instagram.com/msgsolucionesdigitales/', 'https://www.linkedin.com/in/msg-soluciones-digitales-b44301453/'],
  makesOffer: ['Automatización Industrial e Inteligente', 'Ciberseguridad', 'Robótica a Medida', 'Electrónica y Sensores', 'Machine Learning e Inteligencia Contextual'].map((name) => ({
    '@type': 'Offer',
    itemOffered: { '@type': 'Service', name },
  })),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`scroll-smooth ${jakarta.variable} ${jetbrains.variable}`}>
      <body className="bg-[#0B1F3A] text-slate-100 font-sans selection:bg-cyan-500/20 selection:text-cyan-300 antialiased overflow-x-clip">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(DATOS_EMPRESA) }} />
        <Marco>{children}</Marco>
      </body>
    </html>
  );
}
