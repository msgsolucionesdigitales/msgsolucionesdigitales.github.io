// Página propia de cada servicio (/servicios/<slug>/). Datos puros, sin React, para que los usen
// la página del servidor (título, descripción, sitemap) y el componente que la dibuja.
//
// Los textos explican en qué consiste cada servicio con lo que ya dice el resto del sitio.
// No llevan plazos, cantidades de clientes ni resultados prometidos: eso se define en el diagnóstico.
import { SITIO } from './paginas';

export interface PaginaServicio {
  /** Id del servicio en SERVICES (components/ServicesSection.tsx). */
  id: string;
  /** Último tramo de la dirección: con las palabras con que se busca. */
  slug: string;
  /** Título del resultado en Google (se le agrega la marca al final). */
  titulo: string;
  /** Texto gris del resultado en Google. */
  descripcion: string;
  /** Encabezado principal de la página. */
  h1: string;
  /** Qué es y qué problema resuelve. */
  parrafos: string[];
  /** Señales de que este servicio es para vos. */
  paraQuien: string[];
  /** Qué incluye el trabajo. */
  incluye: string[];
  preguntas: { p: string; r: string }[];
}

export const PAGINAS_SERVICIOS: PaginaServicio[] = [
  {
    id: 'analisis-qa',
    slug: 'diagnostico-inicial-gratuito',
    titulo: 'Diagnóstico inicial gratuito para tu negocio: software, web y automatización',
    descripcion: 'Contanos qué necesita tu negocio y te decimos qué conviene hacer, sin costo y sin compromiso. Diagnóstico inicial gratuito para PyMEs e industrias de Rosario, Argentina y LATAM.',
    h1: 'Diagnóstico inicial gratuito',
    parrafos: [
      'Antes de proponerte un sistema, una página web o una automatización, necesitamos entender cómo trabajás hoy. El diagnóstico inicial es una charla en la que nos contás qué problema querés resolver y nosotros te decimos qué conviene hacer.',
      'No tiene costo ni te compromete a contratar nada. Si lo que necesitás se resuelve con algo más simple de lo que pensabas, también te lo decimos.',
    ],
    paraQuien: [
      'Sabés que algo en tu negocio se podría hacer mejor, pero no por dónde empezar',
      'Tenés una idea de sistema, web o aplicación y querés saber si es viable',
      'Querés comparar opciones antes de invertir',
    ],
    incluye: [
      'Una reunión para entender cómo trabajás y qué necesitás',
      'Una recomendación concreta sobre qué conviene hacer',
      'Un prototipo para que veas la solución antes de empezar',
      'Un presupuesto definido, sin letra chica',
    ],
    preguntas: [
      { p: '¿De verdad es gratis?', r: 'Sí. El diagnóstico inicial no tiene costo y no te obliga a contratar ningún servicio.' },
      { p: '¿Cómo lo pido?', r: 'Escribinos por WhatsApp o por e-mail con tu nombre y el rubro de tu empresa, y coordinamos la reunión.' },
    ],
  },
  {
    id: 'automatizacion',
    slug: 'automatizaciones',
    titulo: 'Automatización de procesos para PyMEs e industrias en Rosario',
    descripcion: 'Automatizamos turnos, reservas, recordatorios, consultas comerciales, tareas administrativas y reportes, e integramos tus sistemas. Lo que hacés a mano, que se haga solo. Diagnóstico inicial gratuito.',
    h1: 'Automatización de procesos para tu empresa',
    parrafos: [
      'Automatizar es hacer que las tareas repetitivas se resuelvan solas: cargar los mismos datos en dos lugares, avisar un turno, armar el reporte de todos los lunes, responder siempre la misma consulta.',
      'Relevamos cómo se hace hoy cada tarea, detectamos cuáles se pueden automatizar y conectamos los sistemas que ya usás para que la información pase de uno a otro sin que alguien la copie a mano.',
    ],
    paraQuien: [
      'Tu equipo pierde tiempo en tareas que se repiten todos los días',
      'Cargás la misma información en más de un sistema o planilla',
      'Se te pasan turnos, seguimientos o vencimientos',
      'Armás reportes a mano con datos que ya están en tus sistemas',
    ],
    incluye: [
      'Turnos, reservas y recordatorios automáticos',
      'Respuesta y derivación de consultas comerciales',
      'Integración entre tus sistemas',
      'Tareas administrativas y reportes automáticos',
      'Asistentes web que guían a tus clientes',
    ],
    preguntas: [
      { p: '¿Tengo que cambiar los sistemas que ya uso?', r: 'No necesariamente. En el diagnóstico vemos qué usás hoy y si se puede integrar tal como está.' },
      { p: '¿Qué tareas se pueden automatizar?', r: 'Las que se repiten y siguen siempre los mismos pasos: avisos, cargas de datos, reportes, turnos y respuestas a consultas frecuentes.' },
    ],
  },
  {
    id: 'ciberseguridad',
    slug: 'ciberseguridad',
    titulo: 'Ciberseguridad para PyMEs y empresas en Rosario',
    descripcion: 'Revisamos tus sistemas y equipos, detectamos riesgos y vulnerabilidades, ordenamos los accesos y te entregamos un informe. Protegé los datos de tu negocio y de tus clientes. Diagnóstico inicial gratuito.',
    h1: 'Ciberseguridad para tu empresa',
    parrafos: [
      'Los datos de tu negocio y de tus clientes están en computadoras, celulares, cuentas de correo, WhatsApp y sistemas. Si alguien entra donde no debe, o se pierde esa información, el negocio se frena.',
      'Revisamos tus sistemas y equipos, encontramos los puntos débiles, los cerramos y te dejamos un informe claro con lo que se hizo y lo que conviene mantener.',
    ],
    paraQuien: [
      'No sabés quién tiene acceso a qué dentro de tu empresa',
      'Varias personas comparten las mismas contraseñas',
      'Guardás datos de clientes y querés cuidarlos',
      'Querés saber qué tan expuesto está tu negocio',
    ],
    incluye: [
      'Revisión de riesgos y vulnerabilidades',
      'Accesos ordenados y seguros para cada persona',
      'Cierre de los puntos débiles encontrados',
      'Informe con lo revisado y las recomendaciones',
    ],
    preguntas: [
      { p: '¿Sirve para una empresa chica?', r: 'Sí. Las empresas chicas también guardan datos de clientes, cuentas y sistemas que conviene proteger.' },
      { p: '¿Qué recibo al terminar?', r: 'Un informe con lo que revisamos, lo que corregimos y las recomendaciones para mantenerlo seguro.' },
    ],
  },
  {
    id: 'software-a-medida',
    slug: 'software-a-medida',
    titulo: 'Software a medida en Rosario para PyMEs e industrias',
    descripcion: 'Desarrollo de software a medida: sistemas de gestión, stock, turnos o lo que tu negocio necesite, hechos para tu forma de trabajar. Te lo mostramos funcionando antes de seguir. Diagnóstico inicial gratuito.',
    h1: 'Desarrollo de software a medida',
    parrafos: [
      'Un software a medida es un sistema hecho para cómo trabaja tu negocio, en lugar de adaptar tu negocio a un programa genérico. Sirve cuando las planillas ya no alcanzan o cuando los sistemas enlatados no hacen lo que necesitás.',
      'Relevamos tu forma de trabajar, construimos el sistema y lo probamos con vos. Antes de programarlo completo te mostramos un prototipo, para que veas cómo va a funcionar y pidas cambios a tiempo.',
    ],
    paraQuien: [
      'Manejás el negocio con planillas que ya quedaron chicas',
      'El sistema que usás no se adapta a tu forma de trabajar',
      'Necesitás unir gestión, stock, turnos o ventas en un solo lugar',
      'Querés un sistema propio que crezca con tu empresa',
    ],
    incluye: [
      'Relevamiento de cómo trabajás y qué necesitás',
      'Sistemas de gestión, stock, turnos o lo que haga falta',
      'Prototipo para verlo funcionando antes de seguir',
      'Pruebas en cada etapa del desarrollo',
      'Puesta en marcha y capacitación de tu equipo',
    ],
    preguntas: [
      { p: '¿Puedo ver el sistema antes de que esté terminado?', r: 'Sí. Te mostramos un prototipo y lo revisamos juntos; seguimos adelante cuando estás de acuerdo.' },
      { p: '¿Qué pasa después de la entrega?', r: 'Te acompañamos después del lanzamiento y mejoramos el sistema a medida que cambia tu negocio.' },
    ],
  },
  {
    id: 'paginas-web',
    slug: 'paginas-web',
    titulo: 'Diseño y desarrollo de páginas web en Rosario',
    descripcion: 'Páginas web rápidas, claras, que se ven bien en el celular y preparadas para que te encuentren en buscadores y te escriban. Hacemos tu sitio desde cero. Diagnóstico inicial gratuito.',
    h1: 'Diseño y desarrollo de páginas web',
    parrafos: [
      'Tu página web es el lugar donde un posible cliente decide si te escribe o sigue buscando. Tiene que cargar rápido, entenderse a primera vista y verse bien en el celular.',
      'Hacemos tu sitio desde cero, pensado para que el visitante encuentre lo que busca y te contacte, y preparado para que los buscadores lo puedan leer.',
    ],
    paraQuien: [
      'Todavía no tenés página web o la que tenés quedó vieja',
      'Tu sitio no se ve bien en el celular',
      'Recibís visitas pero casi nadie te escribe',
      'Querés aparecer cuando buscan lo que ofrecés',
    ],
    incluye: [
      'Sitio hecho desde cero para tu marca',
      'Optimizado para celular y buscadores',
      'Pensado para que el visitante te escriba',
      'Carga rápida y textos claros',
    ],
    preguntas: [
      { p: '¿La página se va a ver bien en el celular?', r: 'Sí. La diseñamos y la probamos en celular y en computadora.' },
      { p: '¿Ayuda a que me encuentren en Google?', r: 'La dejamos preparada para que los buscadores la puedan leer. La posición en los resultados depende además del tiempo y de la competencia de cada rubro.' },
    ],
  },
  {
    id: 'ecommerce',
    slug: 'tienda-online',
    titulo: 'Tienda online y e-commerce para tu negocio',
    descripcion: 'Creamos tu tienda online con catálogo autoadministrable, carrito y cobros online, conectada con tu stock y con avisos de pedidos al instante. Vendé las 24 horas. Diagnóstico inicial gratuito.',
    h1: 'Tienda online (e-commerce)',
    parrafos: [
      'Una tienda online te permite vender a cualquier hora, aunque el local esté cerrado. El cliente ve el catálogo, arma su pedido y paga desde el celular.',
      'Armamos tu tienda con catálogo, carrito y cobros online, conectada con tu stock para que no vendas lo que no tenés, y con avisos para que te enteres de cada pedido en el momento.',
    ],
    paraQuien: [
      'Vendés por redes o WhatsApp y tomar cada pedido a mano te lleva mucho tiempo',
      'Querés que tus clientes compren a cualquier hora',
      'Necesitás que el stock de la tienda coincida con el real',
      'Querés cargar y cambiar productos y precios vos mismo',
    ],
    incluye: [
      'Catálogo autoadministrable',
      'Carrito de compras y cobros online',
      'Conexión con tu stock',
      'Avisos de pedidos y stock al instante',
    ],
    preguntas: [
      { p: '¿Puedo cargar los productos yo?', r: 'Sí. El catálogo es autoadministrable: cargás y modificás productos, precios y fotos sin depender de nosotros.' },
      { p: '¿Cómo me entero de un pedido?', r: 'La tienda te avisa en el momento cuando entra un pedido.' },
    ],
  },
  {
    id: 'aplicaciones-moviles',
    slug: 'aplicaciones-moviles',
    titulo: 'Desarrollo de aplicaciones móviles para Android y iPhone',
    descripcion: 'Desarrollamos aplicaciones móviles a medida para tus clientes o tu equipo: pedidos, turnos o reservas desde el teléfono, con notificaciones push. Android y iPhone. Diagnóstico inicial gratuito.',
    h1: 'Desarrollo de aplicaciones móviles',
    parrafos: [
      'Una aplicación propia pone a tu negocio en el celular de tus clientes o de tu equipo: pueden pedir, reservar o sacar un turno sin llamar ni escribir.',
      'Desarrollamos la app a medida de tu negocio, para Android y iPhone, y con notificaciones que llegan directo al teléfono.',
    ],
    paraQuien: [
      'Tus clientes te piden, reservan o sacan turno seguido',
      'Tu equipo trabaja en la calle y necesita cargar datos desde el celular',
      'Querés avisarles novedades directo al teléfono',
    ],
    incluye: [
      'App a medida para tus clientes o tu equipo',
      'Pedidos, turnos o reservas desde el teléfono',
      'Notificaciones push directas al celular',
      'Versión para Android y iPhone',
    ],
    preguntas: [
      { p: '¿Funciona en Android y en iPhone?', r: 'Sí, desarrollamos la aplicación para los dos.' },
      { p: '¿Necesito una app o alcanza con una página web?', r: 'Depende de para qué la van a usar. Lo vemos en el diagnóstico inicial, que es gratuito, y te recomendamos lo que te convenga.' },
    ],
  },
  {
    id: 'crm',
    slug: 'crm',
    titulo: 'CRM para PyMEs: tus clientes y ventas en un solo lugar',
    descripcion: 'Implementamos un CRM para tu empresa: ficha e historial de cada cliente, ventas y recordatorios de seguimiento comercial en un solo lugar. Que no se te pase ningún cliente. Diagnóstico inicial gratuito.',
    h1: 'CRM: tus clientes en un solo lugar',
    parrafos: [
      'Un CRM es el sistema donde queda registrado todo lo que pasa con cada cliente: quién es, qué consultó, qué compró y cuándo hay que volver a contactarlo.',
      'Cuando esa información está repartida entre cuadernos, planillas y chats, se pierden ventas. Con el CRM tu equipo ve el historial completo y recibe recordatorios para hacer el seguimiento a tiempo.',
    ],
    paraQuien: [
      'Los datos de tus clientes están repartidos entre planillas y chats',
      'Se te pasan presupuestos sin seguimiento',
      'Más de una persona atiende a los mismos clientes',
      'Querés saber en qué estado está cada venta',
    ],
    incluye: [
      'Ficha e historial completo de cada cliente',
      'Ventas y seguimientos en un solo lugar',
      'Recordatorios de seguimiento comercial',
    ],
    preguntas: [
      { p: '¿Qué es un CRM?', r: 'Es un sistema para ordenar la relación con tus clientes: guarda sus datos, su historial y los próximos pasos de cada venta.' },
      { p: '¿Cuándo conviene tener uno?', r: 'Cuando ya no podés seguir a todos tus clientes de memoria o en una planilla, o cuando varias personas atienden a los mismos clientes.' },
    ],
  },
  {
    id: 'bots-whatsapp',
    slug: 'bots-de-whatsapp',
    titulo: 'Bots de WhatsApp para empresas: atención automática a toda hora',
    descripcion: 'Creamos bots de WhatsApp para tu negocio: responden consultas, toman pedidos y dan turnos solos, a toda hora, y te pasan con una persona cuando hace falta. Diagnóstico inicial gratuito.',
    h1: 'Bots de WhatsApp para tu negocio',
    parrafos: [
      'Un bot de WhatsApp responde por vos las consultas que se repiten: horarios, precios, estado de un pedido, turnos disponibles. Lo hace a cualquier hora y sin que el cliente espere.',
      'Lo armamos para tu negocio: responde consultas, toma pedidos y da turnos, y cuando la conversación necesita a una persona, te la pasa.',
    ],
    paraQuien: [
      'Recibís muchos mensajes con las mismas preguntas',
      'Te escriben fuera de horario y contestás tarde',
      'Tomás pedidos o turnos por WhatsApp a mano',
      'Querés atender más consultas sin sumar personal',
    ],
    incluye: [
      'Respuestas automáticas a consultas frecuentes',
      'Toma de pedidos y turnos',
      'Atención a toda hora',
      'Derivación a una persona cuando hace falta',
    ],
    preguntas: [
      { p: '¿El cliente puede hablar con una persona?', r: 'Sí. El bot resuelve lo repetitivo y te pasa la conversación cuando hace falta.' },
      { p: '¿Qué puede hacer el bot?', r: 'Responder consultas, tomar pedidos y dar turnos. Qué va a hacer en tu caso lo definimos según cómo atendés hoy.' },
    ],
  },
  {
    id: 'asistentes',
    slug: 'asistentes-digitales',
    titulo: 'Asistentes digitales personalizados y animación web',
    descripcion: 'Diseñamos un asistente digital propio para tu página web: un personaje dibujado y animado a medida de tu marca, que recibe a los visitantes y responde preguntas frecuentes. Diagnóstico inicial gratuito.',
    h1: 'Asistentes digitales personalizados',
    parrafos: [
      'Un asistente digital es un personaje propio que vive en tu página web: recibe a quien entra, lo guía hacia lo que busca y responde las preguntas más frecuentes.',
      'Lo dibujamos y lo animamos a medida de tu marca, para que tu web tenga una cara reconocible. En este mismo sitio podés ver uno funcionando: Marcio, el robot que aparece abajo a la derecha.',
    ],
    paraQuien: [
      'Querés que tu web se diferencie de las demás',
      'Tus visitantes no encuentran rápido lo que buscan',
      'Respondés siempre las mismas preguntas',
      'Tu marca tiene (o querés que tenga) un personaje propio',
    ],
    incluye: [
      'Personaje dibujado a medida de tu marca',
      'Animación para tu página web',
      'Bienvenida y guía para los visitantes',
      'Respuestas a preguntas frecuentes',
    ],
    preguntas: [
      { p: '¿El personaje es exclusivo de mi marca?', r: 'Sí. Lo dibujamos y animamos a medida, pensado para tu marca.' },
      { p: '¿Dónde puedo ver un ejemplo?', r: 'En este sitio: Marcio, nuestro asistente, está abajo a la derecha en todas las páginas.' },
    ],
  },
  {
    id: 'campanas-ads',
    slug: 'campanas-meta-google-ads',
    titulo: 'Campañas en Meta Ads y Google Ads: publicidad en Instagram, Facebook y Google',
    descripcion: 'Gestionamos tus campañas de publicidad en Instagram, Facebook y Google, con informes claros de resultados. Que te encuentren los clientes que buscás. Diagnóstico inicial gratuito.',
    h1: 'Campañas en Meta y Google Ads',
    parrafos: [
      'La publicidad online muestra tu negocio a las personas que están buscando lo que ofrecés, o que se parecen a tus clientes. Bien gestionada, cada peso invertido se puede medir.',
      'Nos ocupamos de la gestión mensual de tus campañas en Instagram, Facebook y Google, y te mandamos informes claros para que sepas qué se hizo y qué resultado dio. La inversión en publicidad va aparte de la gestión.',
    ],
    paraQuien: [
      'Publicás en redes pero no llegan consultas nuevas',
      'Probaste "promocionar" publicaciones y no supiste si sirvió',
      'Querés aparecer cuando buscan lo que vendés',
      'Necesitás saber cuánto te cuesta conseguir cada consulta',
    ],
    incluye: [
      'Pauta en Instagram, Facebook y Google',
      'Gestión mensual de las campañas',
      'Informes claros de retorno y resultados',
    ],
    preguntas: [
      { p: '¿El precio incluye lo que se invierte en publicidad?', r: 'No. El precio es por la gestión mensual; la inversión en publicidad va aparte y la definís vos.' },
      { p: '¿Cómo sé si la campaña funciona?', r: 'Te mandamos informes con los resultados de cada campaña.' },
    ],
  },
  {
    id: 'estrategia-marca',
    slug: 'estrategia-de-marca',
    titulo: 'Estrategia y análisis de marca para PyMEs',
    descripcion: 'Analizamos tu marca y tu competencia y armamos un plan de acción para redes, web y campañas: qué decir, a quién y cómo, para que tu marca venda más. Diagnóstico inicial gratuito.',
    h1: 'Estrategia y análisis de marca',
    parrafos: [
      'Antes de publicar, pautar o rediseñar conviene tener claro qué decir, a quién y cómo. Sin eso, las redes, la web y la publicidad tiran cada una para su lado.',
      'Analizamos tu marca y tu competencia y te entregamos un plan de acción concreto para redes, web y campañas.',
    ],
    paraQuien: [
      'Publicás seguido pero sin un rumbo claro',
      'No sabés en qué te diferenciás de tu competencia',
      'Vas a invertir en publicidad o en una web nueva y querés hacerlo con un plan',
    ],
    incluye: [
      'Análisis de tu marca',
      'Análisis de tu competencia',
      'Plan de acción para redes, web y campañas',
    ],
    preguntas: [
      { p: '¿Qué recibo al terminar?', r: 'Un análisis de tu marca y un plan de acción para redes, web y campañas.' },
      { p: '¿Sirve si recién empiezo?', r: 'Sí. Empezar con un plan te evita rehacer el logo, la web o las campañas más adelante.' },
    ],
  },
  {
    id: 'identidad-marca',
    slug: 'identidad-visual',
    titulo: 'Identidad visual: diseño de logo, colores y manual de marca',
    descripcion: 'Diseñamos la identidad visual de tu marca: logo, paleta de colores, tipografías y un manual de marca para usarla siempre igual. Diagnóstico inicial gratuito.',
    h1: 'Identidad visual para tu marca',
    parrafos: [
      'La identidad visual es cómo se ve tu marca en todos lados: el logo, los colores y las tipografías. Cuando es coherente, te reconocen en la vidriera, en las redes y en la factura.',
      'Diseñamos el logo, la paleta de colores y el sistema visual, y te entregamos un manual de marca para que cualquiera que la use lo haga siempre igual.',
    ],
    paraQuien: [
      'Estás empezando y todavía no tenés logo',
      'Tu marca se ve distinta en cada lugar',
      'Tu logo quedó viejo o no te representa',
    ],
    incluye: [
      'Logo',
      'Paleta cromática y tipografías',
      'Sistema visual',
      'Manual de marca para usarla siempre igual',
    ],
    preguntas: [
      { p: '¿Qué es un manual de marca?', r: 'Es el documento que explica cómo usar el logo, los colores y las tipografías, para que la marca se vea siempre igual.' },
      { p: '¿Qué incluye?', r: 'Logo, paleta de colores, tipografías y el manual de marca.' },
    ],
  },
];

export const paginaDeServicio = (slug: string) => PAGINAS_SERVICIOS.find((p) => p.slug === slug);
export const paginaPorId = (id: string) => PAGINAS_SERVICIOS.find((p) => p.id === id);
/** Dirección de la página de un servicio (con barra final, como exporta Next). */
export const hrefServicio = (id: string) => {
  const p = paginaPorId(id);
  return p ? `/servicios/${p.slug}/` : '/servicios/';
};
export const urlServicio = (slug: string) => `${SITIO}/servicios/${slug}/`;
