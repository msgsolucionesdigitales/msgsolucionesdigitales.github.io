// Datos de contacto compartidos por las secciones que abren WhatsApp.
export const WHATSAPP_NUMBERS = ['5493413130336'];

// Todas las consultas van al mismo número.
export const whatsappLink = (message: string): string => {
  const number = WHATSAPP_NUMBERS[Math.floor(Math.random() * WHATSAPP_NUMBERS.length)];
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
};

// Casillas del dominio (Cloudflare Email Routing las reenvía al Gmail).
// Redes de MSG Soluciones Digitales
export const REDES = {
  linkedin: 'https://www.linkedin.com/in/msg-soluciones-digitales-b44301453/',
  instagram: 'https://www.instagram.com/msgsolucionesdigitales/',
};

// Todavía no hay casilla de mail: el contacto es por WhatsApp. Cuando la haya, se carga acá.
export const HAY_MAIL = false;
export const VENTAS_EMAIL = '';
export const SOPORTE_EMAIL = '';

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
export const mailtoLink = (para: string, asunto: string, cuerpo: string): string => gmailPara(para, asunto, cuerpo);

export const gmailLink = (subject: string, body: string): string => gmailPara(CONTACT_EMAIL, subject, body);
export const ventasMailto = (subject: string, body: string): string => mailtoLink(CONTACT_EMAIL, subject, body);
