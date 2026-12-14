// ─────────────────────────────────────────────────────────────
//  DATOS DE LA WEB — edita aquí y se actualiza toda la web.
//  Todo lo marcado con  ⚠️  es un dato de EJEMPLO que hay que
//  sustituir por el real antes de publicar.
// ─────────────────────────────────────────────────────────────

export const site = {
  brand: 'Jana Dietista',
  name: 'Janira',
  role: 'Dietista',
  tagline: 'Cuida tu alimentación. Disfruta de comer.',
  description:
    'Dietista en Gran Canaria y online. Te ayudo a mejorar tus hábitos, cuidar tu salud digestiva y adaptar tu alimentación a intolerancias, sin dietas imposibles.',

  // ⚠️ Número de WhatsApp en formato internacional, sin "+" ni espacios.
  whatsapp: '34600000000',
  whatsappDisplay: '600 000 000', // ⚠️
  email: 'hola@janadietista.es', // ⚠️

  instagram: 'jana.nutriciononline',
  instagramUrl: 'https://www.instagram.com/jana.nutriciononline/',

  // ⚠️ Nº de colegiada (obligatorio mostrarlo en webs sanitarias).
  colegiada: 'Nº colegiada: pendiente',

  location: {
    center: 'Centro Estético Ángela Méndez',
    town: 'Moya',
    island: 'Gran Canaria',
    mapQuery: 'Centro Estético Ángela Méndez, Moya, Gran Canaria',
  },

  // ⚠️ Datos del titular para los textos legales.
  legal: {
    owner: 'Janira [Apellidos]',
    nif: '00000000X',
    address: 'Moya, Las Palmas (Gran Canaria)',
  },
};

export const waLink = (text = 'Hola Janira, me gustaría pedir información sobre tus consultas.') =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

// ⚠️ Tarifas de ejemplo — ajusta precios, duraciones y textos.
export const rates = [
  {
    name: 'Primera consulta',
    price: 50,
    unit: 'sesión',
    duration: '60 min',
    note: 'Online o presencial',
    features: [
      'Historia clínica y dietética completa',
      'Revisión de síntomas y analíticas',
      'Objetivos realistas pactados contigo',
      'Pautas y herramientas para empezar',
    ],
    featured: false,
  },
  {
    name: 'Bono acompañamiento',
    price: 120,
    unit: '4 revisiones',
    duration: '30–40 min c/u',
    note: 'La opción más elegida',
    features: [
      'Cuatro consultas de seguimiento',
      'Ajustes según cómo te vayas sintiendo',
      'Ideas de menús y recetas adaptadas',
      'Dudas por WhatsApp entre sesiones',
    ],
    featured: true,
  },
  {
    name: 'Revisión',
    price: 35,
    unit: 'sesión',
    duration: '30–40 min',
    note: 'Para pacientes en seguimiento',
    features: [
      'Valoración de avances',
      'Ajuste de pautas y objetivos',
      'Resolución de dudas',
    ],
    featured: false,
  },
];

export const services = [
  {
    title: 'Mejorar tus hábitos alimentarios',
    text: 'Aprender a organizar tus comidas, elegir alimentos y adquirir herramientas para cuidar tu alimentación.',
    img: 'photo-1498837167922-ddd27525d352',
  },
  {
    title: 'Cuidar tu salud digestiva',
    text: 'Adaptar tu alimentación a tus necesidades digestivas y aprender a identificar qué puede ayudarte a sentirte mejor.',
    img: 'photo-1488459716781-31db52582fe9',
  },
  {
    title: 'Aprender a comer de forma equilibrada',
    text: 'Comprender cómo alimentarte, combinar alimentos y tomar decisiones con mayor autonomía.',
    img: 'photo-1484480974693-6ca0a78fb36b',
  },
  {
    title: 'Adaptar tu alimentación a tus necesidades',
    text: 'Encontrar alternativas y organizar tu alimentación cuando existen intolerancias u otras necesidades específicas.',
    img: 'photo-1509440159596-0249088772ff',
  },
];

export const faqs = [
  {
    q: '¿Qué diferencia hay entre la consulta online y la presencial?',
    a: 'Ninguna en el contenido: dedico el mismo tiempo y recibes el mismo material. La online se hace por videollamada desde donde estés; la presencial, en el Centro Estético Ángela Méndez, en Moya.',
  },
  {
    q: '¿Voy a tener que seguir una dieta cerrada?',
    a: 'No es mi forma de trabajar. Construimos juntas pautas flexibles que encajen con tu rutina, tus gustos y tu vida social, para que puedas mantenerlas en el tiempo.',
  },
  {
    q: 'Tengo intolerancias o problemas digestivos, ¿puedes ayudarme?',
    a: 'Sí, es una parte muy importante de mi trabajo y algo que conozco también en primera persona. Si hace falta, coordinamos con tu médico o especialista de digestivo.',
  },
  {
    q: '¿Qué tengo que llevar a la primera consulta?',
    a: 'Si tienes analíticas recientes, informes médicos o un registro de lo que comes, tráelos. Si no, no pasa nada: empezamos por conocerte.',
  },
  {
    q: '¿Cómo reservo y cómo se paga?',
    a: 'Escríbeme por WhatsApp y buscamos un hueco. El pago puede hacerse por Bizum, transferencia o en el centro en el caso de las consultas presenciales.',
  },
  {
    q: '¿Y si no puedo acudir a mi cita?',
    a: 'Avísame con al menos 24 horas y la cambiamos sin problema. Las cancelaciones con menos antelación podrán cobrarse.',
  },
];

export const img = (id: string, w = 1200, h?: number) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&q=75&w=${w}${h ? `&h=${h}` : ''}`;

// Prefija rutas internas con la base (necesario en GitHub Pages: /jana-dietista/...)
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');
export const u = (path: string) => BASE + path;
