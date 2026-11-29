// Preguntas frecuentes y sus categorías (filtros de la sección FAQ).

import { sitio } from './sitio';

export const categoriasFaq = [
  { id: 'all', label: 'Todas' },
  { id: 'general', label: 'Servicios' },
  { id: 'chofer', label: 'Chofer de reemplazo' },
  { id: 'cotizacion', label: 'Cotización' },
  { id: 'cobertura', label: 'Cobertura y horario' },
];

export const preguntas = [
  {
    cat: 'chofer',
    pregunta: '¿Qué es un chofer de reemplazo?',
    respuesta:
      'Es un conductor que maneja tu propio vehículo cuando tú no estás en condiciones de hacerlo, por ejemplo si estás cansado o tomaste. Así llegas a tu destino con tu carro y de forma segura.',
    abierta: true,
  },
  {
    cat: 'chofer',
    pregunta: '¿Cuándo conviene pedir un chofer?',
    respuesta:
      'Cuando tomaste, cuando te sientes agotado tras la jornada o en viajes largos. La visibilidad nocturna y el cansancio aumentan el riesgo: si no estás seguro, no te arriesgues y llámanos.',
  },
  {
    cat: 'general',
    pregunta: '¿Qué servicios ofrecen?',
    respuesta: 'Ofrecemos cuatro servicios: SOS Logística, SOS Delivery, SOS Almacén y SOS Choferes (chofer de reemplazo).',
  },
  {
    cat: 'general',
    pregunta: '¿Puedo contratar más de un servicio?',
    respuesta: 'Sí. Con nosotros tienes un solo contacto para todos los servicios. Cuéntanos qué necesitas y lo coordinamos.',
  },
  {
    cat: 'cotizacion',
    pregunta: '¿Cómo solicito una cotización?',
    respuesta: `Escríbenos por WhatsApp al ${sitio.telefono} indicando el servicio, la dirección y el horario. Con esos datos te enviamos la cotización.`,
  },
  {
    cat: 'cotizacion',
    pregunta: '¿Cuánto cuesta el servicio?',
    respuesta: 'Te enviamos la cotización según los detalles de tu solicitud. Escríbenos y te respondemos por WhatsApp.',
  },
  {
    cat: 'cobertura',
    pregunta: '¿En qué zonas trabajan?',
    respuesta:
      'Atendemos en Lima. Para recorridos fuera de la ciudad o casos especiales, consúltanos y te confirmamos la disponibilidad.',
  },
  {
    cat: 'cobertura',
    pregunta: '¿En qué horario atienden?',
    respuesta: 'Estamos siempre abiertos. Puedes escribirnos por WhatsApp o llamarnos cuando lo necesites.',
  },
];
