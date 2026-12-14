export const WHATSAPP_NUMBER = "19396410504";
export const CALL_NUMBER = "19396410504";
export const GOOGLE_MAPS_URL = "https://maps.app.goo.gl/FzhFftbpyGhMNzvE6";
export const LEGAL_LAST_UPDATED = "29 de julio de 2026";

export const formatCurrency = (amount: number) =>
  `$${amount.toLocaleString("en-US")}`;

export const depositAmount = 25;
export const depositLabel = `Depósito para separar cita: ${formatCurrency(depositAmount)}`;

export const appointmentPolicies = {
  depositAmount,
  depositLabel,
  reservation:
    "La cita queda reservada después de confirmar disponibilidad, recibir el depósito de $25 y obtener confirmación del equipo.",
  depositApplication:
    "El depósito de $25 se acredita al balance del servicio reservado.",
  changes:
    "Los cambios o cancelaciones requieren un aviso mínimo de 24 horas.",
  lateCancellation:
    "El depósito se pierde cuando la cancelación se realiza con menos de 24 horas de aviso o la persona no se presenta a la cita.",
  lateArrival:
    "Después de 15 minutos de tardanza, la cita puede reducirse o reprogramarse según la disponibilidad y el tiempo necesario para prestar el servicio de manera apropiada.",
  writtenTerms:
    "El depósito se acredita al balance del servicio. Los cambios o cancelaciones requieren al menos 24 horas de aviso; de lo contrario, o si la persona no se presenta, el depósito se pierde.",
  packageTerms:
    "Los paquetes de seis sesiones tienen una vigencia de 12 meses desde la fecha de compra, no son transferibles y no son reembolsables. Las sesiones no utilizadas pueden reprogramarse únicamente dentro de su vigencia.",
  acceptanceSummary:
    "Acepto la política de depósito, cambios, cancelaciones, ausencias, tardanzas y paquetes de Aurum Nova.",
} as const;

export const clinicalTransparency = {
  activeServices:
    "El sitio publica únicamente los servicios confirmados como activos en Aurum Nova.",
  professionalScope:
    "Cada integrante se presenta según su credencial vigente y trabaja dentro del alcance profesional aplicable.",
  medicalComponents:
    "Cualquier componente que requiera orden, prescripción o manejo médico se coordina únicamente después de la evaluación y autorización profesional correspondientes.",
  collaborators:
    "Los profesionales colaboradores se publican como parte del equipo solo después de formalizar y confirmar su relación y alcance operativo.",
} as const;

export interface LaserSingleSession {
  zone: string;
  price: number;
}

export interface LaserSixSessionPackage {
  zone: string;
  regularPrice: number;
  packagePrice: number;
  savings: number;
}

export const laserSingleSessions = [
  { zone: "Bigote", price: 20 },
  { zone: "Orejas", price: 30 },
  { zone: "Axilas", price: 40 },
  { zone: "Nuca", price: 50 },
  { zone: "Cuello", price: 50 },
  { zone: "Cóccix", price: 60 },
  { zone: "Brazilian", price: 60 },
  { zone: "Antebrazos", price: 70 },
  { zone: "Rostro mujer", price: 79 },
  { zone: "Pecho", price: 80 },
  { zone: "Abdomen", price: 80 },
  { zone: "Glúteos", price: 80 },
  { zone: "Rostro hombre", price: 99 },
  { zone: "Media pierna", price: 120 },
  { zone: "Muslos", price: 129 },
  { zone: "Piernas completas", price: 199 },
  { zone: "Espalda", price: 199 },
] as const satisfies readonly LaserSingleSession[];

export const laserSixSessionPackages = [
  { zone: "Bigote", regularPrice: 120, packagePrice: 100, savings: 20 },
  { zone: "Orejas", regularPrice: 180, packagePrice: 150, savings: 30 },
  { zone: "Axilas", regularPrice: 240, packagePrice: 205, savings: 35 },
  { zone: "Nuca", regularPrice: 300, packagePrice: 255, savings: 45 },
  { zone: "Cuello", regularPrice: 300, packagePrice: 255, savings: 45 },
  { zone: "Cóccix", regularPrice: 360, packagePrice: 305, savings: 55 },
  { zone: "Brazilian", regularPrice: 360, packagePrice: 305, savings: 55 },
  { zone: "Antebrazos", regularPrice: 420, packagePrice: 355, savings: 65 },
  { zone: "Rostro mujer", regularPrice: 474, packagePrice: 399, savings: 75 },
  { zone: "Pecho", regularPrice: 480, packagePrice: 410, savings: 70 },
  { zone: "Abdomen", regularPrice: 480, packagePrice: 410, savings: 70 },
  { zone: "Glúteos", regularPrice: 480, packagePrice: 410, savings: 70 },
  { zone: "Rostro hombre", regularPrice: 594, packagePrice: 505, savings: 89 },
  { zone: "Media pierna", regularPrice: 720, packagePrice: 610, savings: 110 },
  { zone: "Muslos", regularPrice: 774, packagePrice: 660, savings: 114 },
  { zone: "Piernas completas", regularPrice: 1194, packagePrice: 1015, savings: 179 },
  { zone: "Espalda", regularPrice: 1194, packagePrice: 1015, savings: 179 },
] as const satisfies readonly LaserSixSessionPackage[];

export const laserStartingPriceLabel = `Desde ${formatCurrency(laserSingleSessions[0].price)}`;
export const laserStartingPriceByZoneLabel = `${laserStartingPriceLabel} por zona`;

export const activeServices = [
  {
    label: "Programa de Optimización Metabólica",
    shortLabel: "Optimización Metabólica",
    href: "/programa-metabolico",
    price: "Desde $350",
    priceNote: "programa mensual sujeto a evaluación",
  },
  {
    label: "Láser Diodo",
    shortLabel: "Láser Diodo",
    href: "/laser-diodo",
    price: laserStartingPriceLabel,
    priceNote: "por zona",
  },
  {
    label: "Facial Profundo Personalizado",
    shortLabel: "Facial Profundo",
    href: "/estetica-faciales",
    price: "Desde $65",
    priceNote: "según evaluación de piel",
  },
] as const;

export type ActiveService = (typeof activeServices)[number];

export const getServicePriceLine = (service: ActiveService) =>
  service.href === "/laser-diodo"
    ? laserStartingPriceByZoneLabel
    : service.price;

export const displayHours = [
  "Lunes a viernes: 8:00 a.m. - 5:00 p.m.",
  "Sábados: 8:00 a.m. - 3:00 p.m.",
  "Atención exclusivamente mediante cita previa.",
] as const;

export const schemaOpeningHours = [
  {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "08:00",
    closes: "17:00",
  },
  {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: "Saturday",
    opens: "08:00",
    closes: "15:00",
  },
] as const;

export const aurumMethod = [
  "Escuchar",
  "Evaluar",
  "Personalizar",
  "Implementar",
  "Acompañar",
  "Medir",
  "Coordinar",
] as const;

export const publicMethod = [
  "Evaluamos",
  "Personalizamos",
  "Acompañamos",
  "Medimos",
] as const;

export const teamMembers = [
  {
    name: "Andrés E. Alcántara Hirsch",
    credential: "PA-C · Licencia PR 1587",
    role: "Physician Assistant certificado y licenciado en Puerto Rico",
    details: ["Médico graduado", "CPR", "BLS", "ACLS"],
    focus:
      "Evaluación, orientación clínica y seguimiento dentro del alcance profesional aplicable.",
    scopeNote:
      "La mención de médico graduado describe su formación académica. Los servicios se ofrecen bajo la licencia profesional vigente y el alcance aplicable en Puerto Rico.",
  },
  {
    name: "Jenisha “Liz” Cabán",
    credential: "RN, BSN",
    role: "Enfermera registrada",
    details: ["CPR", "Flebotomía", "Estética y toxina botulínica", "Powder brows"],
    focus:
      "Acompañamiento de enfermería, estética clínica y preparación cuidadosa de la experiencia del paciente.",
    scopeNote:
      "Las certificaciones complementarias describen formación profesional; no anuncian por sí solas un servicio activo ni sustituyen las autorizaciones requeridas.",
  },
] as const;

export const siteConfig = {
  name: "Aurum Nova Wellness Clinic",
  legalName: null,
  tagline: "Seguimiento y optimización clínica",
  category: "Centro de seguimiento y optimización clínica",
  brandIdea: "El cuidado no termina en la consulta.",
  promise:
    "Claridad, atención profesional y un proceso organizado antes, durante y después del tratamiento.",
  signature: "Precisión clínica con hospitalidad premium.",
  description:
    "Aurum Nova integra evaluación profesional, tecnología y acompañamiento para convertir objetivos de salud y bienestar en procesos organizados, responsables y medibles.",
  phone: "+1 (939) 641-0504",
  phoneRaw: CALL_NUMBER,
  callNumber: CALL_NUMBER,
  callDisplay: "+1 (939) 641-0504",
  whatsapp: WHATSAPP_NUMBER,
  whatsappDisplay: "+1 (939) 641-0504",
  instagram: "@aurumnovawc",
  instagramUrl: "https://instagram.com/aurumnovawc",
  email: "aurumnovawc@gmail.com",
  address: "16 Calle Ana Lens Susoni, Infinity Health Shared Spaces, Arecibo, Puerto Rico",
  addressShort: "16 Calle Ana Lens Susoni, Infinity Health Shared Spaces",
  landmarkNote: "En la misma calle del restaurante Black Mamba.",
  mapsUrl: GOOGLE_MAPS_URL,
  city: "Arecibo",
  state: "PR",
  country: "US",
  zip: "00612",
  hours: schemaOpeningHours,
  displayHours,
  appointmentOnly: "Atención exclusivamente mediante cita previa.",
  coordinates: null,
  domain: "aurumnovawellnessclinic.com",
  url: "https://aurumnovawellnessclinic.com",
  contentLastUpdated: "2026-07-29",
  legalLastUpdated: LEGAL_LAST_UPDATED,
  locale: "es-PR",
  ogLocale: "es_PR",
  activeServices,
  publicMethod,
  aurumMethod,
  teamMembers,
  pendingConfirmation: [
    "Nombre legal/comercial final",
    "Coordenadas exactas",
    "Fotografías oficiales de equipo y espacio físico",
    "Confirmación operacional de servicios futuros",
    "Nombre y alcance de cualquier profesional médico colaborador, únicamente después de formalizar el contrato correspondiente",
  ],
};

export const siteUrl = (path = "/") =>
  new URL(path, `${siteConfig.url}/`).toString();

export const whatsappLink = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const callLink = () => `tel:${CALL_NUMBER}`;

export const defaultWhatsappMessage =
  "Hola, quiero coordinar una evaluación en Aurum Nova Wellness Clinic.";
