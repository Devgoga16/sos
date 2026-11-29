// Tarjetas de la sección «¿Por qué elegirnos?».
// icono = id del sprite (src/components/IconSprite.astro) sin el prefijo «i-».

import { sitio } from './sitio';

export const beneficios = [
  {
    icono: 'clock',
    titulo: 'Siempre abiertos',
    texto: 'Escríbenos o llámanos a la hora que sea. Coordinamos tu servicio sin complicaciones.',
    etiqueta: 'Disponibilidad',
    detalle: 'Todos los servicios',
  },
  {
    icono: 'check',
    titulo: 'Cuatro servicios, un contacto',
    texto: 'Logística, delivery, almacén y choferes con un solo proveedor y un solo número.',
    etiqueta: 'Todo en uno',
    detalle: sitio.telefono,
  },
  {
    icono: 'wa',
    titulo: 'Atención por WhatsApp',
    texto: 'Cotiza desde tu celular, sin formularios largos ni intermediarios.',
    etiqueta: 'Contacto directo',
    detalle: 'Respuesta por chat',
  },
  {
    icono: 'star',
    titulo: 'Enfoque en seguridad vial',
    texto: 'Promovemos una conducción responsable: si no estás en condiciones, no manejes. Nosotros lo hacemos por ti.',
    etiqueta: 'Seguridad primero',
    detalle: 'SOS Choferes',
  },
  {
    icono: 'pin',
    titulo: 'Atención en Lima',
    texto: 'Trabajamos en Lima. Si tu servicio involucra otra zona, consúltanos y te confirmamos.',
    etiqueta: 'Cobertura',
    detalle: sitio.ciudad,
  },
  {
    icono: 'arrow',
    titulo: 'Cotización a tu medida',
    texto: 'Nos cuentas qué necesitas y te respondemos con una propuesta según tu solicitud.',
    etiqueta: 'Sin vueltas',
    detalle: 'Cotiza por WhatsApp',
  },
];
