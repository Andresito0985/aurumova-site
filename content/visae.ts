// Contenido de /visae.
//
// Los servicios y sus descripciones salen del catálogo de la agenda VISAÉ v13.
// No llevan precio ni duración: en la agenda los precios están vacíos y las
// duraciones son de prueba. No se prometen resultados ni permanencia.
import { whatsappLink } from "@/content/site";

export const VISAE_INSTAGRAM = {
  handle: "@visae_",
  url: "https://www.instagram.com/visae_/",
} as const;

export const visaeBookingLink = (service?: string) =>
  whatsappLink(
    service
      ? `Hola, quiero reservar una cita en VISAÉ: ${service}.`
      : "Hola, quiero reservar una cita en VISAÉ.",
  );

/** Reserva desde "Elige tu forma": la forma va como referencia, no como encargo. */
export const visaeShapeLink = (shape: string) =>
  whatsappLink(
    `Hola, quiero reservar una cita en VISAÉ. Como referencia, me gusta la ceja ${shape.toLowerCase()}.`,
  );

export interface VisaeService {
  id: string;
  /** Nombre completo, para mensajes y lectores de pantalla. */
  name: string;
  /** Parte en condensada y parte en cursiva del nombre. */
  lead: string;
  accent: string;
  area: "Cejas" | "Labios";
  description: string;
  image: string;
  imageAlt: string;
}

export const visaeServices: readonly VisaeService[] = [
  {
    id: "diseno",
    name: "Diseño y depilación de cejas",
    lead: "Diseño",
    accent: "y depilación",
    area: "Cejas",
    description: "Un contorno cuidado, definido a tu medida.",
    image: "/images/visae/diseno.webp",
    imageAlt: "Lápiz blanco marcando los puntos guía bajo el arco de una ceja",
  },
  {
    id: "laminacion",
    name: "Laminación de cejas",
    lead: "Laminación",
    accent: "de cejas",
    area: "Cejas",
    description: "Forma, dirección y cuidado del vello de tus cejas.",
    image: "/images/visae/laminacion.webp",
    imageAlt: "Ceja con el vello peinado hacia arriba junto a un cepillo",
  },
  {
    id: "micropigmentacion",
    name: "Micropigmentación de cejas",
    lead: "Micropigmentación",
    accent: "de cejas",
    area: "Cejas",
    description: "Diseño de cejas que parte de tus facciones y preferencias.",
    image: "/images/visae/micropigmentacion.webp",
    imageAlt: "Ceja con acabado difuminado, más definida hacia la cola",
  },
  {
    id: "lip-blush",
    name: "Lip blush",
    lead: "Lip blush",
    accent: "en tu tono",
    area: "Labios",
    description: "Diseño y micropigmentación de labios con una evaluación individual.",
    image: "/images/visae/lip-blush.webp",
    imageAlt: "Labios con un tono rosado suave y bordes difuminados",
  },
  {
    id: "neutralizacion",
    name: "Neutralización de labios",
    lead: "Neutralización",
    accent: "de labios",
    area: "Labios",
    description: "Una propuesta de color según tu punto de partida y objetivo.",
    image: "/images/visae/neutralizacion.webp",
    imageAlt: "Mano con guante sosteniendo tres cápsulas de pigmento",
  },
];

export const visaeSteps = [
  {
    title: "Escríbenos",
    text: "Dinos por WhatsApp qué servicio te interesa y coordinamos la fecha.",
  },
  {
    title: "Diseñamos",
    text: "Antes de comenzar definimos contigo la forma, el tono y el resultado que buscas.",
  },
  {
    title: "Cuidamos",
    text: "Al terminar te explicamos cómo cuidar la zona según el servicio.",
  },
] as const;

export const VISAE_NOTE =
  "Los resultados varían según la piel, el vello y el cuidado posterior. Si tienes piel sensible, alergias o irritación en la zona, infórmalo antes de reservar.";

// Preguntas frecuentes — aprobadas por la clínica el 13-dic-2026. Sin plazos, precios, anestesia ni nombres de
// medicamentos; la salud se habla en persona, no por WhatsApp.
export const visaeFaqs = [
  {
    question: "¿Cómo sé qué servicio me conviene?",
    answer:
      "En la cita miramos tus facciones, tu vello y tu piel, y definimos contigo la forma y el tono antes de empezar. Si dudas entre dos servicios, escríbenos cuál te interesa y lo vemos en la cita.",
  },
  {
    question: "¿La forma que elijo en la página es la que me harán?",
    answer:
      "No exactamente. Las formas de la página son referencias para empezar a conversar. La tuya se diseña sobre tu rostro y la apruebas antes de comenzar.",
  },
  {
    question: "¿Cómo me preparo?",
    answer:
      "Llega sin maquillaje en la zona y evita exfoliantes o tratamientos fuertes ahí los días previos. Si usas retinoides o productos exfoliantes potentes, coméntalo en la evaluación: puede que convenga esperar.",
  },
  {
    question: "¿Se siente molestia?",
    answer:
      "Depende de la persona, la zona y el servicio. Antes de empezar te explicamos cada paso, y puedes pedir una pausa cuando lo necesites.",
  },
  {
    question: "¿Cómo se ve justo después?",
    answer:
      "En micropigmentación y lip blush el color suele verse más intenso los primeros días y se suaviza al cicatrizar. Por eso el resultado se valora cuando la piel termina de recuperarse, no el mismo día.",
  },
  {
    question: "¿Qué cuidados hay después?",
    answer:
      "Al terminar te explicamos los cuidados de tu servicio. En general, los primeros días conviene no tocar ni rascar la zona, evitar el sol directo, el vapor y la piscina, y no usar exfoliantes ahí.",
  },
  {
    question: "¿Cuánto dura el resultado?",
    answer:
      "Varía según el servicio, tu piel, tu vello y el cuidado posterior. La micropigmentación se aclara con el tiempo y puede necesitar retoques: no es permanente. Te orientamos según tu caso.",
  },
  {
    question: "¿Hay casos en que conviene esperar?",
    answer:
      "Sí. Por ejemplo, durante el embarazo o la lactancia, con irritación, heridas o una afección activa en la zona, con tendencia a cicatrices elevadas, si tomas medicamentos que afectan la coagulación o la cicatrización, o si has tenido herpes labial y te interesa un servicio de labios. Lo revisamos en la evaluación y, si hace falta, te pediremos consultar antes con tu médico.",
  },
  {
    question: "¿Qué escribo por WhatsApp?",
    answer:
      "El servicio que te interesa y tu disponibilidad. No hace falta enviar fotos ni información de salud por ese medio: eso lo hablamos en persona.",
  },
] as const;

// Liz en VISAÉ. Credenciales tomadas de las ya aprobadas para /equipo
// (content/site.ts) y de la presentación pública recomendada. La toxina
// botulínica queda fuera a propósito: mencionarla aquí sugeriría un servicio.
//
// Pendiente de Liz (13-dic-2026): retrato con autorización escrita, biografía en
// sus palabras, qué servicios de VISAÉ realiza y, si quiere, frase y firma.
// Hasta tener retrato y biografía la sección solo se ve en desarrollo.
export interface VisaeArtist {
  name: string;
  credential: string;
  lead: string;
  credentials: readonly { term: string; detail: string }[];
  scopeNote: string;
  /** Retrato vertical 4:5. Va en /public/images/visae/liz/. */
  portrait: { src: string; alt: string } | null;
  /** 80–120 palabras, escritas o aprobadas por Liz. */
  bio: string | null;
  /** Frase corta suya; aparece palabra a palabra. */
  quote: string | null;
  /** Firma vectorizada desde un escaneo: un solo trazo. */
  signature: { d: string; viewBox: string } | null;
  /** 2–3 fotos reales trabajando, con permiso de quien aparezca. */
  work: readonly { src: string; alt: string }[];
}

export const visaeArtist: VisaeArtist = {
  name: "Jenisha “Liz” Cabán",
  credential: "RN, BSN",
  lead: "Enfermera registrada con formación complementaria en estética, flebotomía y técnicas especializadas.",
  credentials: [
    { term: "RN", detail: "Enfermera registrada" },
    { term: "BSN", detail: "Bachelor of Science in Nursing" },
    { term: "Estética", detail: "Formación complementaria" },
    { term: "Powder Brows", detail: "Certificación" },
    { term: "Flebotomía", detail: "Certificación" },
    { term: "CPR", detail: "Certificación" },
  ],
  scopeNote:
    "Las certificaciones describen formación profesional; no anuncian por sí solas un servicio ni sustituyen las autorizaciones requeridas.",
  portrait: null,
  bio: null,
  quote: null,
  signature: null,
  work: [],
};

export const visaeArtistReady = Boolean(visaeArtist.portrait && visaeArtist.bio);
