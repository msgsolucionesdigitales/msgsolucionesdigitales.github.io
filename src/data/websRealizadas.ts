// Páginas web que hicimos para clientes. Para sumar otra: agregar una entrada acá y sus dos capturas en public/webs/.
export interface WebRealizada {
  id: string;
  nombre: string;
  rubro: string;
  url: string;
  descripcion: string;
  /** Sólo cosas que se puedan comprobar entrando a la página. */
  tiene: string[];
  seo: string;
  compu: string;
  celular: string;
}

export const WEBS_REALIZADAS: WebRealizada[] = [
  {
    id: 'arte-digital-mcr',
    nombre: 'Arte Digital MCR',
    rubro: 'Diseño gráfico · Rosario',
    url: 'https://msgsolucionesdigitales.com.ar/pagina-web-artedigital-MCR/',
    descripcion: 'La página de María Clara Rodríguez, diseñadora gráfica: muestra quién es, qué hace y sus trabajos, y lleva la consulta directo a su WhatsApp.',
    tiene: [
      'Portfolio con sus trabajos',
      'Visor 3D para girar los modelos',
      'Formulario que arma el mensaje de WhatsApp',
      'Diseño adaptado al celular',
    ],
    seo: 'El título dice qué hace y dónde («Diseñadora gráfica en Rosario»), todas las imágenes tienen su descripción y cuenta con mapa del sitio para Google.',
    compu: '/webs/arte-digital-mcr-compu.webp',
    celular: '/webs/arte-digital-mcr-celular.webp',
  },
];
