// Base de conocimiento del asistente (Marcio).
// Separada del componente para poder probarla y para que el día que entre la IA
// sea el mismo catálogo el que le pasemos como contexto.
//
// Cada tema tiene patrones con peso: cuanto más específica es la palabra, más pesa.
//  - exacto:  la palabra tiene que ser una palabra entera del mensaje.
//             Se usa para las cortas y ambiguas ('ia', 'app', 'web', 'bot'),
//             porque como pedazo de texto aparecen dentro de otras ('d-ia-gnóstico').
//  - prefijo: alcanza con que una palabra del mensaje empiece así
//             ('automatiz' cubre automatizar, automatización, automatizado…).
//  - frase:   varias palabras seguidas ('vender online', 'página web').

export type TipoPatron = 'exacto' | 'prefijo' | 'frase';

export interface Patron {
  tipo: TipoPatron;
  valor: string;
  peso: number;
}

export const ex = (valor: string, peso = 3): Patron => ({ tipo: 'exacto', valor, peso });
export const pre = (valor: string, peso = 3): Patron => ({ tipo: 'prefijo', valor, peso });
export const fr = (valor: string, peso = 4): Patron => ({ tipo: 'frase', valor, peso });

export interface Tema {
  id: string;
  /** Texto del botón en la grilla de opciones. */
  boton: string;
  /** Si es false no aparece en la grilla, pero sigue siendo matcheable al escribir. */
  enGrilla?: boolean;
  patrones: Patron[];
  respuesta: string;
  /** Id de un elemento de la web para el botón "Ver en la web". */
  seccion?: string;
  /** Mensaje con el que se abre WhatsApp / el e-mail. */
  whatsapp: string;
  /** Id en SERVICIOS_SOFTWARE, para poder contestar el precio de este tema. */
  precioId?: string;
  /** Temas relacionados que se ofrecen como chips después de responder. */
  relacionados?: string[];
  /** 'soporte': WhatsApp y e-mail van a soporte técnico (clientes) en vez de a ventas. */
  canal?: 'ventas' | 'soporte';
}

export const TEMAS: Tema[] = [
  {
    id: 'automatizacion',
    boton: 'Automatizaciones',
    enGrilla: true,
    patrones: [
      pre('automatiz', 4), fr('tareas repetitivas', 4), fr('carga de datos', 4),
      fr('a mano', 3), fr('copiar y pegar', 4), fr('todos los dias lo mismo', 4),
      pre('planilla', 3), ex('excel', 3), ex('n8n', 4), ex('zapier', 4), ex('make', 2),
      pre('integra', 2), pre('sincroniz', 3), pre('recordatorio', 2), pre('reporte', 2),
      pre('factur', 2), pre('remito', 3), pre('stock', 2), pre('inventario', 2),
      pre('repetitiv', 3), ex('proceso', 2), ex('procesos', 2), ex('tarea', 1), ex('tareas', 1),
    ],
    respuesta:
      'Conectamos tus planillas, sistemas y procesos para que las tareas repetitivas se hagan solas: datos que se cargan solos, recordatorios automáticos y reportes sin armarlos a mano.',
    seccion: 'servicio-automatizacion',
    whatsapp: 'Hola MSG Soluciones Digitales, quiero consultar por automatizaciones para mi negocio.',
    precioId: 'automatizacion',
    relacionados: ['bots', 'crm', 'precio', 'diagnostico'],
  },
  {
    id: 'bots',
    boton: 'Bots de WhatsApp',
    enGrilla: true,
    patrones: [
      ex('bot', 4), ex('bots', 4), pre('chatbot', 4), pre('whatsapp', 4), ex('wpp', 4),
      pre('whats', 3), fr('responder mensajes', 4), fr('tomar pedidos', 4),
      fr('atencion al cliente', 3), fr('fuera de horario', 3), fr('las 24 horas', 3),
      pre('mensaj', 1), pre('pedido', 2), pre('respond', 2), pre('atencion', 1),
      pre('turno', 2), pre('reserva', 2), pre('consulta', 1),
    ],
    respuesta:
      'Armamos bots de WhatsApp que responden las consultas de siempre, toman pedidos y turnos a toda hora, y te pasan el chat a una persona cuando hace falta.',
    seccion: 'servicio-bots-whatsapp',
    whatsapp: 'Hola MSG Soluciones Digitales, quiero consultar por un bot de WhatsApp.',
    precioId: 'bots-whatsapp',
    relacionados: ['automatizacion', 'crm', 'precio', 'diagnostico'],
  },
  {
    id: 'ciberseguridad',
    boton: 'Ciberseguridad',
    enGrilla: true,
    patrones: [
      pre('ciberseg', 5), pre('segur', 3), ex('ciber', 4), pre('hacke', 4), pre('vulnerab', 4),
      pre('ransom', 5), pre('phishing', 5), ex('virus', 3), pre('malware', 4),
      fr('me entraron', 4), fr('robo de datos', 4), fr('perdi informacion', 4),
      fr('copia de seguridad', 4), ex('backup', 3), pre('backups', 3),
      pre('contrasena', 3), pre('clave', 2), pre('proteg', 2), pre('riesgo', 2),
      pre('auditor', 3), pre('pentest', 5), pre('firewall', 4), ex('datos', 1),
    ],
    respuesta:
      'Revisamos tus sistemas y equipos, te decimos qué riesgos tienen con un informe claro, ordenamos quién accede a qué y protegemos los datos de tu negocio y de tus clientes.',
    seccion: 'servicio-ciberseguridad',
    whatsapp: 'Hola MSG Soluciones Digitales, quiero consultar por ciberseguridad para mi negocio.',
    precioId: 'ciberseguridad',
    relacionados: ['productos', 'diagnostico', 'precio'],
  },
  {
    id: 'ecommerce',
    boton: 'Tienda online',
    enGrilla: true,
    patrones: [
      pre('ecommerce', 5), fr('e commerce', 5), pre('tienda', 4), fr('vender online', 5),
      fr('venta online', 5), fr('ventas online', 5), fr('vender por internet', 5),
      pre('carrito', 4), pre('catalogo', 3), ex('shop', 3), pre('checkout', 4),
      pre('mercadopago', 4), fr('medios de pago', 4), fr('cobrar con tarjeta', 4),
      pre('tiendanube', 4), pre('shopify', 4), pre('woocommerce', 4), pre('envio', 2),
    ],
    respuesta:
      'Armamos tu tienda online: catálogo, carrito y cobros, conectada con tu stock y con tu WhatsApp para que no se te pase ningún pedido.',
    seccion: 'servicio-ecommerce',
    whatsapp: 'Hola MSG Soluciones Digitales, quiero consultar por una tienda online.',
    precioId: 'ecommerce',
    relacionados: ['web', 'marketing', 'precio', 'diagnostico'],
  },
  {
    id: 'web',
    boton: 'Página web',
    enGrilla: true,
    patrones: [
      fr('pagina web', 5), fr('paginas web', 5), fr('sitio web', 5), fr('pagina de internet', 5),
      pre('landing', 5), fr('una web', 4), ex('web', 2), ex('website', 4),
      fr('presencia online', 4), fr('no tengo web', 5), fr('renovar la web', 5),
      fr('rediseno', 4), pre('wordpress', 3), ex('dominio', 3), pre('hosting', 3),
      ex('seo', 3), pre('posicionamiento', 3),
    ],
    respuesta:
      'Hacemos tu web desde cero: una página rápida, que se ve bien en el celular, pensada para que te encuentren en Google y para que el visitante termine escribiéndote. Si además querés vender, se arma como tienda online.',
    seccion: 'servicio-paginas-web',
    whatsapp: 'Hola MSG Soluciones Digitales, quiero consultar por una página web para mi negocio.',
    precioId: 'paginas-web',
    relacionados: ['webs-realizadas', 'ecommerce', 'identidad', 'diagnostico'],
  },
  {
    id: 'apps',
    boton: 'Aplicación móvil',
    enGrilla: true,
    patrones: [
      ex('app', 4), ex('apps', 4), pre('aplicacion', 4), fr('app movil', 5),
      fr('aplicacion movil', 5), fr('para el celular', 4), ex('android', 4), ex('ios', 4),
      pre('iphone', 3), pre('celular', 2), ex('movil', 2), pre('playstore', 4),
      fr('play store', 4), fr('app store', 4),
    ],
    respuesta:
      'Hacemos aplicaciones móviles a medida de tu negocio, para Android y iPhone: para tus clientes o para tu propio equipo en la calle.',
    seccion: 'servicio-aplicaciones-moviles',
    whatsapp: 'Hola MSG Soluciones Digitales, quiero consultar por una aplicación móvil.',
    precioId: 'aplicaciones-moviles',
    relacionados: ['crm', 'web', 'precio', 'diagnostico'],
  },
  {
    id: 'crm',
    boton: 'CRM y clientes',
    enGrilla: true,
    patrones: [
      // "mis clientes" aparece en cualquier frase de cualquier rubro: pesa poco a propósito.
      ex('crm', 5), fr('base de clientes', 4), fr('mis clientes', 2), fr('seguimiento de clientes', 5),
      fr('cartera de clientes', 5), fr('historial del cliente', 5), fr('no se a quien', 4),
      pre('seguimiento', 3), pre('agenda', 2), pre('turno', 2), pre('ficha', 2),
      pre('cliente', 1), pre('vendedor', 2), pre('embudo', 4), ex('pipeline', 4),
      pre('cobranza', 3), pre('presupuestos', 1),
    ],
    respuesta:
      'Armamos un CRM con todos tus clientes, ventas y seguimientos en un solo lugar: quién te escribió, en qué quedaron, qué hay que hacer hoy y qué se está por cerrar.',
    seccion: 'servicio-crm',
    whatsapp: 'Hola MSG Soluciones Digitales, quiero consultar por un CRM para mi negocio.',
    precioId: 'crm',
    relacionados: ['automatizacion', 'apps', 'precio', 'diagnostico'],
  },
  {
    id: 'productos',
    boton: 'Productos propios',
    enGrilla: true,
    patrones: [
      pre('golondrina', 5), ex('chaja', 5), fr('micro hub', 4), pre('sensor', 3),
      ex('plc', 4), ex('modbus', 5), ex('rs485', 5), fr('riel din', 5), pre('tablero', 3),
      pre('silo', 4), fr('cadena de frio', 5), ex('oee', 4), pre('planta', 2),
      pre('maquina', 2), pre('industrial', 2), pre('telemetr', 4), pre('monitore', 3),
      ex('temperatura', 3), pre('alerta', 2), ex('camara', 2), fr('edge ai', 5),
    ],
    respuesta:
      'En nuestro catálogo vas a encontrar Golondrina Automatización, Golondrina Personal y CHAJÁ. Golondrina Automatización detecta eventos o anomalías en tus procesos y activa acciones automáticamente, sin que tengas que pedirlas: por ejemplo, puede monitorear equipos, generar alertas y ejecutar acciones según las condiciones que definamos. Golondrina Personal se conecta con las aplicaciones que elijas y te avisa o recuerda lo que necesites. CHAJÁ protege tus sistemas y automatiza procesos desde un equipo instalado en tu planta, galpón o comercio. También desarrollamos sistemas a medida y ofrecemos Análisis Funcional para relevar tu necesidad, definir requisitos y diseñar la solución antes de desarrollarla.',
    seccion: 'productos',
    whatsapp: 'Hola MSG Soluciones Digitales, quiero consultar por Golondrina Automatización, Golondrina Personal o CHAJÁ.',
    relacionados: ['ciberseguridad', 'automatizacion', 'persona'],
  },
  {
    id: 'marketing',
    boton: 'Campañas y marketing',
    enGrilla: true,
    patrones: [
      pre('campana', 4), pre('publicidad', 4), pre('publicitar', 4), ex('ads', 5),
      fr('google ads', 5), fr('meta ads', 5), pre('instagram', 3), pre('facebook', 3),
      ex('meta', 2), ex('tiktok', 3), pre('marketing', 4), pre('pauta', 4),
      fr('redes sociales', 4), ex('redes', 2), pre('estrategia', 2), pre('anunci', 3),
      fr('mas clientes', 3), fr('conseguir clientes', 4),
    ],
    respuesta:
      'Armamos y gestionamos campañas en Meta (Instagram y Facebook) y Google Ads, con el análisis y la estrategia de tu marca detrás, y te pasamos informes de resultados.',
    seccion: 'servicio-campanas-ads',
    whatsapp: 'Hola MSG Soluciones Digitales, quiero consultar por campañas y estrategia de marca.',
    precioId: 'campanas-ads',
    relacionados: ['identidad', 'web', 'precio', 'diagnostico'],
  },
  {
    id: 'identidad',
    boton: 'Identidad visual',
    enGrilla: true,
    patrones: [
      pre('identidad', 4), ex('logo', 5), pre('logotipo', 5), pre('isologo', 5),
      pre('tipografi', 4), fr('manual de marca', 5), fr('paleta de colores', 5),
      pre('branding', 5), pre('rebrand', 5), ex('marca', 2), ex('colores', 2),
      ex('color', 1), pre('disen', 2),
    ],
    respuesta:
      'Hacemos la identidad visual de tu marca: logo, colores, tipografías y un manual para que todo lo que publiques se vea igual y se reconozca.',
    seccion: 'servicio-identidad-marca',
    whatsapp: 'Hola MSG Soluciones Digitales, quiero consultar por la identidad visual de mi marca.',
    precioId: 'identidad-marca',
    relacionados: ['marketing', 'web', 'precio', 'diagnostico'],
  },
  {
    id: 'software',
    boton: 'Software a medida',
    enGrilla: true,
    patrones: [
      fr('a medida', 5), pre('software', 4), pre('sistema', 3),
    ],
    respuesta:
      'Hacemos sistemas a medida para cómo trabaja tu negocio: punto de venta, gestión comercial, turnos y reservas, catálogos, stock o lo que necesites. En el diagnóstico inicial gratuito vemos qué te conviene.',
    seccion: 'servicio-software-a-medida',
    whatsapp: 'Hola MSG Soluciones Digitales, quiero consultar por un software a medida.',
    precioId: 'software-a-medida',
    relacionados: ['proyectos', 'ver-combos', 'diagnostico', 'persona'],
  },
  {
    id: 'proyectos',
    boton: 'Ver sistemas',
    enGrilla: true,
    patrones: [
      fr('ver sistemas', 5), fr('sus sistemas', 5), pre('sistema', 3),
      pre('proyecto', 4), pre('ejemplo', 4), pre('portfolio', 5), ex('demo', 4), pre('demos', 4),
      ex('mostrador', 5), fr('catalogo digital', 5), fr('catalogo de aberturas', 5),
      fr('punto de venta', 5), fr('gestion comercial', 5), fr('reservas de canchas', 5),
      fr('ya hicieron', 5), fr('trabajos anteriores', 5), fr('casos de exito', 5),
      pre('referencia', 3), pre('hicieron', 3), ex('caso', 2), ex('casos', 2),
      ex('trabajo', 1), ex('trabajos', 2), fr('puedo ver', 3),
    ],
    respuesta:
      'Podés ver algunos sistemas desarrollados que ofrecemos junto a Golondrina, como Mostrador, punto de venta, gestión comercial, reservas de canchas, catálogo digital de aberturas y cursos online. Hacé clic en «Ver sistemas» para conocer cada uno mediante un video.',
    seccion: 'proyectos',
    whatsapp: 'Hola MSG Soluciones Digitales, vi sus sistemas y quiero hacer una consulta.',
    relacionados: ['software', 'armar-presupuesto', 'ver-combos', 'diagnostico'],
  },
  {
    id: 'nosotros',
    boton: 'Quiénes somos',
    enGrilla: false,
    patrones: [
      fr('quienes son', 5), fr('quien es', 4), fr('quienes somos', 5), pre('equipo', 3),
      fr('donde estan', 5), fr('de donde son', 5), pre('rosario', 4), pre('empresa', 2),
      pre('experiencia', 3), pre('fundador', 4), pre('tecnolog', 2), ex('stack', 4),
      fr('que tecnologias', 5),
    ],
    respuesta:
      'MSG Soluciones Digitales la fundó María Sofía Genta y trabaja en remoto desde Rosario, Santa Fe, con un equipo formado por profesionales. Diseñamos el software de tu sistema y, si vemos que es viable, también desarrollamos el hardware. En Quiénes somos hay más detalle.',
    seccion: 'sobre-nosotros',
    whatsapp: 'Hola MSG Soluciones Digitales, quiero saber más sobre ustedes y su equipo.',
    relacionados: ['diagnostico', 'persona'],
  },
  {
    id: 'diagnostico',
    boton: 'Diagnóstico inicial gratuito',
    enGrilla: true,
    patrones: [
      pre('diagnostic', 5), ex('gratis', 4), pre('gratuit', 4), fr('sin cargo', 4),
      fr('sin compromiso', 4), fr('por donde empiezo', 5), fr('como empezamos', 5),
      fr('primera reunion', 5), fr('no se que necesito', 5), fr('me ayudan', 3),
      fr('necesito ayuda', 4), fr('necesito una mano', 4), fr('no se por donde', 5),
      fr('me pueden ayudar', 4), fr('que me recomiendan', 5), fr('no entiendo nada', 4),
      pre('asesor', 3), pre('reunion', 3),
    ],
    respuesta:
      'El diagnóstico es 100% gratuito y sin compromiso: nos contás qué te está costando, miramos cómo trabajás hoy y te decimos cómo lo resolveríamos y qué saldría. Si no te cierra, no pasa nada.',
    seccion: 'servicio-analisis-qa',
    whatsapp: 'Hola MSG Soluciones Digitales, quiero agendar el diagnóstico inicial gratuito.',
    relacionados: ['proyectos', 'persona'],
  },
  {
    id: 'precio',
    boton: '¿Cuáles son los precios de los servicios?',
    enGrilla: true,
    patrones: [
      pre('precio', 4), pre('cuest', 4), pre('cobran', 4), pre('presupuest', 4),
      fr('cuanto sale', 5), fr('cuanto vale', 5), fr('que valor', 4), fr('lista de precios', 5),
      fr('forma de pago', 4), fr('en cuotas', 4), pre('financia', 4), ex('cuanto', 2),
      ex('costo', 3), ex('valor', 2), ex('sale', 1), ex('tarifa', 3), ex('plata', 2),
      pre('barato', 3), pre('caro', 3), ex('arancel', 3),
    ],
    respuesta:
      'Depende de lo que necesites. En la sección Presupuesto podés marcar los servicios que te interesan y ver un rango estimado al instante, y también están los combos. El diagnóstico es gratuito y después te pasamos un presupuesto cerrado, sin sorpresas.',
    seccion: 'facturacion',
    whatsapp: 'Hola MSG Soluciones Digitales, quiero pedir el diagnóstico inicial gratuito y un presupuesto.',
    relacionados: ['diagnostico'],
  },
  {
    id: 'webs-realizadas',
    boton: 'Ver páginas realizadas',
    enGrilla: false,
    patrones: [fr('paginas realizadas', 6), fr('webs realizadas', 6), fr('paginas que hicieron', 6), fr('webs que hicieron', 6), fr('que es el seo', 6), fr('que es seo', 6)],
    respuesta: 'En la sección Páginas web podés ver las que hicimos, por qué conviene tener una y qué es el SEO: preparar tu página para que Google la entienda y la muestre cuando buscan lo que ofrecés.',
    seccion: 'paginas-web-realizadas',
    whatsapp: 'Hola MSG Soluciones Digitales, vi las páginas web que hicieron y quiero consultar por una para mi negocio.',
    relacionados: ['web', 'diagnostico', 'persona'],
  },
  {
    id: 'armar-presupuesto',
    boton: 'Armar presupuesto',
    enGrilla: false,
    patrones: [],
    respuesta: 'Podés consultar los precios y armar tu presupuesto seleccionando los servicios que necesitás.',
    seccion: 'facturacion',
    whatsapp: 'Hola MSG Soluciones Digitales, quiero consultar los precios de los servicios.',
  },
  {
    id: 'ver-combos',
    boton: 'Ver combos',
    enGrilla: false,
    patrones: [],
    respuesta: 'Estos son los combos disponibles de MSG Soluciones Digitales.',
    seccion: 'combos',
    whatsapp: 'Hola MSG Soluciones Digitales, quiero consultar por los combos.',
  },
  {
    id: 'plazos',
    boton: '¿Cuánto tarda?',
    enGrilla: false,
    patrones: [
      fr('cuanto tarda', 5), fr('cuanto demora', 5), fr('cuanto tiempo', 5), pre('plazo', 4),
      fr('para cuando', 5), fr('en cuanto tiempo', 5), pre('demor', 3), pre('tarda', 3),
      fr('es urgente', 4), pre('entrega', 2), fr('cuando estaria', 5),
    ],
    respuesta:
      'Depende del tamaño del proyecto. Una automatización o un bot suelen salir en semanas; una tienda, una app o un CRM llevan más. En el diagnóstico te damos un plazo concreto con etapas, así ves resultados antes de que esté todo terminado.',
    seccion: 'como-trabajamos',
    whatsapp: 'Hola MSG Soluciones Digitales, quiero saber en cuánto tiempo estaría listo mi proyecto.',
    relacionados: ['diagnostico', 'precio', 'persona'],
  },
  {
    id: 'soporte',
    boton: 'Soporte y mantenimiento',
    enGrilla: false,
    patrones: [
      pre('soporte', 4), pre('mantenimiento', 4), fr('despues de entregar', 5),
      fr('si se rompe', 5), pre('garantia', 4), pre('actualiza', 3), ex('abono', 4),
      pre('mensual', 3), pre('suscripcion', 3), fr('hay que pagar todos los meses', 5),
      fr('quiero dar de baja', 5), ex('baja', 2),
    ],
    respuesta:
      'Con el soporte continuo te acompañamos después de la puesta en marcha: seguimiento del funcionamiento, monitoreo, copias de seguridad, mantenimiento, atención ante inconvenientes y horas destinadas a mejoras y ajustes. Es un servicio opcional para mantener tu sistema cuidado y actualizado. Si querés, te contamos cómo contratarlo.',
    seccion: 'facturacion',
    whatsapp: 'Hola MSG Soluciones Digitales, quiero consultar por el soporte y mantenimiento.',
    relacionados: ['precio', 'persona'],
  },
  {
    id: 'soporte-tecnico',
    boton: ' Soporte técnico',
    enGrilla: true,
    canal: 'soporte',
    patrones: [
      fr('soporte tecnico', 7), fr('servicio tecnico', 6), fr('asistencia tecnica', 6), fr('ayuda tecnica', 6),
      fr('no funciona', 6), fr('no anda', 6), fr('dejo de funcionar', 6), fr('no me funciona', 6),
      fr('no carga', 5), fr('se cayo', 6), fr('se colgo', 5), fr('se trabo', 5), fr('tengo un problema', 5),
      pre('error', 4), pre('falla', 3), pre('rompi', 4), pre('reclamo', 4), ex('bug', 5), ex('caido', 4),
      fr('soy cliente', 5),
    ],
    respuesta:
      'Te ofrecemos soporte continuo para acompañarte después de la implementación: monitoreo del sistema, copias de seguridad, mantenimiento, asistencia ante inconvenientes y mejoras evolutivas. También podemos ayudarte a revisar el funcionamiento y mantener la solución actualizada. Para recibir asistencia, seleccioná «Escribir a Soporte técnico» y contanos qué servicio o sistema tenés y qué necesitás resolver.',
    whatsapp: 'Hola MSG Soluciones Digitales, soy cliente y necesito soporte técnico. Sistema: ___ · Qué pasa: ___',
    relacionados: [],
  },
  {
    id: 'persona',
    boton: 'Hablar con una persona',
    enGrilla: true,
    patrones: [
      ex('persona', 4), ex('humano', 5), fr('hablar con alguien', 5), fr('con una persona', 5),
      fr('no sos una persona', 4), pre('telefono', 4), pre('llamar', 4), pre('llamada', 4),
      ex('mail', 3), ex('email', 3), fr('e mail', 3), pre('correo', 3), pre('contacto', 3),
      pre('comunicar', 3), pre('atiende', 3), pre('horario', 2), pre('ubicac', 3),
      fr('donde los encuentro', 5),
    ],
    respuesta:
      '¡Claro! Podés comunicarte directamente con una persona del equipo por WhatsApp o e-mail. Contanos brevemente qué necesitás y te orientamos.',
    whatsapp: 'Hola MSG Soluciones Digitales, quiero hacerles una consulta.',
  },
];

export const temaPorId = (id: string): Tema | undefined => TEMAS.find((t) => t.id === id);

export const temasDeGrilla = (): Tema[] => TEMAS.filter((t) => t.enGrilla);

// ── Intenciones ───────────────────────────────────────────────────────────────
// Son transversales: no reemplazan al tema, lo modifican. "¿cuánto sale una tienda
// online?" es el tema 'ecommerce' con la intención 'precio', y la respuesta junta las dos.

export type IntencionId = 'saludo' | 'gracias' | 'despedida' | 'afirmacion' | 'negacion' | 'quien-sos';

export interface Intencion {
  id: IntencionId;
  patrones: Patron[];
  /** Si es true, se contesta sola sin arrastrar el tema anterior. */
  respuesta: string;
}

export const INTENCIONES: Intencion[] = [
  {
    id: 'saludo',
    patrones: [ex('hola', 5), ex('holis', 5), ex('buenas', 5), fr('buen dia', 5), fr('buenas tardes', 5), fr('buenas noches', 5), ex('hey', 4), ex('que tal', 4)],
    respuesta: 'Hola. Todo gran proyecto empieza con un mensaje: contame qué necesitás resolver, o elegí una opción de acá abajo.',
  },
  {
    id: 'gracias',
    patrones: [pre('gracias', 5), fr('muchas gracias', 5), ex('genial', 4), pre('barbaro', 4), ex('joya', 4), ex('perfecto', 3), ex('buenisimo', 4)],
    respuesta: 'De nada. Si querés seguir, puedo contarte de otro tema o pasarte con una persona del equipo.',
  },
  {
    id: 'despedida',
    patrones: [ex('chau', 5), ex('adios', 5), fr('hasta luego', 5), fr('nos vemos', 4), ex('saludos', 3)],
    respuesta: 'Hasta luego. Cuando quieras volvés a abrir el chat, o nos escribís por WhatsApp.',
  },
  {
    id: 'quien-sos',
    patrones: [fr('quien sos', 5), fr('sos un bot', 5), fr('sos humano', 5), fr('eres un bot', 5), fr('sos real', 4), fr('como te llamas', 5), fr('como te llaman', 5), fr('tu nombre', 5), fr('cual es tu nombre', 5), fr('quien eres', 5)],
    respuesta:
      'Soy el Asistente Marcio de MSG Soluciones Digitales. No soy una persona: respondo con información preparada del sitio. Si querés hablar con alguien del equipo, te paso por WhatsApp o e-mail.',
  },
  {
    id: 'afirmacion',
    patrones: [ex('si', 5), ex('sip', 5), ex('dale', 5), ex('claro', 4), ex('obvio', 4), ex('ok', 4), fr('me interesa', 4), fr('contame mas', 5), ex('bueno', 3)],
    respuesta: '',
  },
  {
    id: 'negacion',
    patrones: [ex('no', 5), ex('nop', 5), fr('no gracias', 5), fr('por ahora no', 5), fr('otra cosa', 4)],
    respuesta: 'Sin problema. ¿Sobre qué otro tema te puedo contar?',
  },
];
