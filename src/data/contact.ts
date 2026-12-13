// Datos de contacto compartidos por las secciones que abren WhatsApp.
export const WHATSAPP_NUMBERS = ['5493413130336'];

// Todas las consultas van al mismo número.
export const whatsappLink = (message: string): string => {
  const number = WHATSAPP_NUMBERS[Math.floor(Math.random() * WHATSAPP_NUMBERS.length)];
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
};

// En la compu abre WhatsApp Web directo, con el mensaje ya escrito; en el celular, la app de WhatsApp.
export const MENSAJE_DIAGNOSTICO = 'Hola MSG Soluciones Digitales, quiero el diagnóstico inicial gratuito. Les cuento qué necesito: ';
export const whatsappWebLink = (message: string): string =>
  `https://web.whatsapp.com/send?phone=${WHATSAPP_NUMBERS[0]}&text=${encodeURIComponent(message)}`;
export const abrirWhatsappWeb = (message: string) => {
  const celu = typeof navigator !== 'undefined' && /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
  const url = celu ? whatsappLink(message) : whatsappWebLink(message);
  const pestana = window.open(url, '_blank');
  if (pestana) pestana.opener = null;
  else window.location.assign(url);
};

// Casillas del dominio (Cloudflare Email Routing las reenvía al Gmail).
// Redes de MSG Soluciones Digitales
export const REDES = {
  linkedin: 'https://www.linkedin.com/in/msg-soluciones-digitales-b44301453/',
  instagram: 'https://www.instagram.com/msgsolucionesdigitales/',
};

// Ventas y soporte usan la misma casilla.
export const HAY_MAIL = true;
export const VENTAS_EMAIL = 'msgsolucionesdigitales@gmail.com';
export const SOPORTE_EMAIL = 'msgsolucionesdigitales@gmail.com';
// «Trabajá con nosotros»: abre un mail a la misma casilla.
export const TRABAJA_MAILTO = `mailto:${VENTAS_EMAIL}?subject=${encodeURIComponent('Quiero trabajar con MSG Soluciones Digitales')}&body=${encodeURIComponent('Hola, me gustaría sumarme al equipo. Les cuento sobre mí: ')}`;

// Soporte para quienes ya son clientes: va aparte de ventas.
// Por ahora usa los mismos números; si hay un número exclusivo de soporte, va acá.
export const SOPORTE_WHATSAPP = WHATSAPP_NUMBERS[0];
export const soporteWhatsappLink = (mensaje = 'Hola MSG Soluciones Digitales, soy cliente y necesito soporte técnico.'): string =>
  `https://wa.me/${SOPORTE_WHATSAPP}?text=${encodeURIComponent(mensaje)}`;
// Consultas y presupuestos van a ventas.
export const CONTACT_EMAIL = VENTAS_EMAIL;

// Redacción de Gmail web en una pestaña nueva, con asunto y texto cargados.
export const gmailPara = (para: string, asunto: string, cuerpo: string): string =>
  `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(para)}&su=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`;

// Todo e-mail de la web abre Gmail en una pestaña nueva (antes abría el programa de correo de la
// compu, por ejemplo Thunderbird). Se mantiene el nombre mailtoLink para no tocar cada botón.
export const esCelular = (): boolean =>
  typeof navigator !== 'undefined' && /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
// En el celular, la redacción de Gmail web no funciona (lleva a la bandeja o a instalar la app):
// ahí se usa mailto:, que abre la app de correo del teléfono con todo cargado.
export const mailtoLink = (para: string, asunto: string, cuerpo: string): string =>
  esCelular()
    ? `mailto:${para}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`
    : gmailPara(para, asunto, cuerpo);

export const gmailLink = (subject: string, body: string): string => gmailPara(CONTACT_EMAIL, subject, body);
export const ventasMailto = (subject: string, body: string): string => mailtoLink(CONTACT_EMAIL, subject, body);

// «Sumate a colaborar con nosotros»: formulario de Google.
export const COLABORAR_FORM = 'https://docs.google.com/forms/d/e/1FAIpQLScaJWmlsyzbWvsyMBmK0lJySrdFyzwnl_lVDP0vrLHf3HBbDQ/viewform';
