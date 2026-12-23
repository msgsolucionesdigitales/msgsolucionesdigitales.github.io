import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { Marco } from '../components/Marco';
import { DESCRIPCION_INICIO, SITIO, TITULO_INICIO } from '../data/paginas';
import '../index.css';
import '../tema-claro.css';

// Las fuentes van dentro del proyecto (src/fuentes/, son variables: un archivo cubre todos los grosores).
// Así el sitio no le pide nada a Google en cada visita, no hay salto de letra al cargar
// y la compilación no depende de tener salida a fonts.googleapis.com.
const jakarta = localFont({ src: '../fuentes/plus-jakarta-sans-latin-wght-normal.woff2', weight: '200 800', style: 'normal', variable: '--fuente-jakarta', display: 'swap' });
const jetbrains = localFont({ src: '../fuentes/jetbrains-mono-latin-wght-normal.woff2', weight: '100 800', style: 'normal', variable: '--fuente-jetbrains', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(SITIO),
  title: TITULO_INICIO,
  description: DESCRIPCION_INICIO,
  icons: { icon: '/favicon.png' },
  // Verificación de propiedad en Google Search Console (prefijo https://msgsolucionesdigitales.com.ar).
  verification: { google: 'UMjw8U8EgBD0W_NX-fPW9Aw45fdVFyX_G75n-tnlluI' },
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
  themeColor: '#F4F7FB',
};

// Datos de la empresa para Google (ficha de negocio en los resultados).
const DATOS_EMPRESA = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'MSG Soluciones Digitales',
  url: `${SITIO}/`,
  logo: `${SITIO}/msg-logo.svg`,
  image: `${SITIO}/og-image.jpg`,
  description: DESCRIPCION_INICIO,
  slogan: 'Startup colaborativa nacida en Rosario',
  foundingLocation: { '@type': 'Place', name: 'Rosario, Santa Fe, Argentina' },
  email: 'msgsolucionesdigitales@gmail.com',
  telephone: ['+54 9 341 313-0336'],
  address: { '@type': 'PostalAddress', addressLocality: 'Rosario', addressRegion: 'Santa Fe', addressCountry: 'AR' },
  areaServed: [{ '@type': 'Country', name: 'Argentina' }, { '@type': 'Place', name: 'Latinoamérica' }],
  knowsLanguage: 'es',
  priceRange: '$$',
  sameAs: ['https://www.instagram.com/msgsolucionesdigitales/', 'https://www.linkedin.com/in/msg-soluciones-digitales-b44301453/'],
  // Los servicios reales del sitio, con las palabras con que se buscan.
  makesOffer: [
    'Desarrollo de software a medida', 'Diseño y desarrollo de páginas web', 'Tiendas online (e-commerce)', 'Aplicaciones móviles', 'CRM para empresas',
    'Bots de WhatsApp', 'Automatización de procesos', 'Asistentes digitales personalizados', 'Ciberseguridad para empresas', 'Diagnóstico inicial gratuito',
    'Campañas en Meta y Google Ads', 'Estrategia y análisis de marca', 'Identidad visual',
  ].map((name) => ({
    '@type': 'Offer',
    itemOffered: { '@type': 'Service', name },
  })),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" data-tema="claro" suppressHydrationWarning className={`scroll-smooth ${jakarta.variable} ${jetbrains.variable}`}>
      <head>
        {/* El tema elegido (claro u oscuro) se aplica antes de dibujar, para que no parpadee. Por defecto: claro. */}
        <script dangerouslySetInnerHTML={{ __html: "try{if(localStorage.getItem('msg-tema')==='oscuro')document.documentElement.dataset.tema='oscuro'}catch(e){}" }} />
      </head>
      <body className="bg-[#0B1F3A] text-slate-100 font-sans selection:bg-cyan-500/20 selection:text-cyan-300 antialiased overflow-x-clip">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(DATOS_EMPRESA) }} />
        <Marco>{children}</Marco>
      </body>
    </html>
  );
}
