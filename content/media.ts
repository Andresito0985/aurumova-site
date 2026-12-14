export type MediaAspectRatio = "4:5" | "3:2" | "16:9" | "1:1";
export type MediaPriority = "P0" | "P1" | "P2";
export type MediaTone = "ivory" | "sand" | "graphite";
export type MediaStatus = "pending" | "approved";
export type MediaSourcePolicy = "official-required" | "licensed-editorial-allowed";

export interface WebsiteMediaSlot {
  id: string;
  route: string;
  title: string;
  publicDescription: string;
  productionBrief: string;
  alt: string;
  aspectRatio: MediaAspectRatio;
  priority: MediaPriority;
  tone: MediaTone;
  sizes: string;
  focalPoint: string;
  sourcePolicy: MediaSourcePolicy;
  status: MediaStatus;
  src: string | null;
  preload?: boolean;
}

/**
 * Single source of truth for every active photographic position.
 *
 * Final photo workflow:
 * 1. Approve license, subject and crop against the production brief.
 * 2. Save the optimized asset under /public/images/official/.
 * 3. Set src and status to "approved" here only.
 *
 * Production details stay internal. The public placeholder only renders the
 * editorial title and publicDescription.
 */
export const websiteMediaSlots = {
  "home-hero": {
    id: "home-hero",
    route: "/",
    title: "Experiencia Aurum Nova",
    publicDescription:
      "Espacio reservado para la fotografía institucional oficial de evaluación, cuidado y seguimiento.",
    productionBrief:
      "Equipo real o interacción profesional dentro de Aurum Nova. Debe comunicar calma, claridad y continuidad; no presentar una persona comprada como paciente o integrante.",
    alt: "Equipo de Aurum Nova durante una orientación profesional en la clínica",
    aspectRatio: "4:5",
    priority: "P0",
    tone: "ivory",
    sizes: "(max-width: 1023px) 92vw, 44vw",
    focalPoint: "50% 42%",
    sourcePolicy: "official-required",
    status: "pending",
    src: null,
    preload: true,
  },
  "home-metabolic": {
    id: "home-metabolic",
    route: "/",
    title: "Optimización metabólica",
    publicDescription:
      "Espacio reservado para una fotografía oficial de orientación y seguimiento.",
    productionBrief:
      "Conversación, revisión organizada o detalle de seguimiento sin información clínica visible, medicamentos, básculas ni narrativa corporal.",
    alt: "Orientación y seguimiento organizado en Aurum Nova",
    aspectRatio: "3:2",
    priority: "P1",
    tone: "graphite",
    sizes: "(max-width: 767px) 92vw, (max-width: 1279px) 44vw, 36vw",
    focalPoint: "50% 50%",
    sourcePolicy: "official-required",
    status: "pending",
    src: null,
  },
  "home-laser": {
    id: "home-laser",
    route: "/",
    title: "Láser Diodo",
    publicDescription:
      "Espacio reservado para una fotografía oficial del equipo real o sala de láser.",
    productionBrief:
      "Equipo de Láser Diodo que realmente utiliza Aurum Nova dentro de su sala, con encuadre limpio y sin fotografía de catálogo.",
    alt: "Equipo de Láser Diodo en la sala clínica de Aurum Nova",
    aspectRatio: "3:2",
    priority: "P0",
    tone: "sand",
    sizes: "(max-width: 767px) 92vw, (max-width: 1279px) 44vw, 31vw",
    focalPoint: "50% 48%",
    sourcePolicy: "official-required",
    status: "pending",
    src: null,
  },
  "home-facial": {
    id: "home-facial",
    route: "/",
    title: "Facial profundo",
    publicDescription:
      "Espacio reservado para una fotografía oficial de preparación facial.",
    productionBrief:
      "Sala, materiales y preparación real con luz cálida clínica. No usar piel retocada, antes/después ni modelos que impliquen resultados.",
    alt: "Preparación del servicio facial dentro de Aurum Nova",
    aspectRatio: "3:2",
    priority: "P1",
    tone: "ivory",
    sizes: "(max-width: 767px) 92vw, (max-width: 1279px) 44vw, 25vw",
    focalPoint: "50% 50%",
    sourcePolicy: "official-required",
    status: "pending",
    src: null,
  },
  "team-andres": {
    id: "team-andres",
    route: "/equipo",
    title: "Retrato oficial de Andrés",
    publicDescription: "Espacio reservado para un retrato profesional oficial del equipo.",
    productionBrief:
      "Retrato real, profesional y natural de Andrés. La imagen no debe comunicar credenciales o alcance distintos a los publicados.",
    alt: "Retrato profesional de Andrés E. Alcántara Hirsch",
    aspectRatio: "4:5",
    priority: "P0",
    tone: "sand",
    sizes: "(max-width: 639px) 88vw, (max-width: 1023px) 36vw, 20vw",
    focalPoint: "50% 32%",
    sourcePolicy: "official-required",
    status: "pending",
    src: null,
  },
  "team-jenisha": {
    id: "team-jenisha",
    route: "/equipo",
    title: "Retrato oficial de Jenisha",
    publicDescription: "Espacio reservado para un retrato profesional oficial del equipo.",
    productionBrief:
      "Retrato real, profesional y natural de Jenisha con presentación coherente con el retrato de Andrés.",
    alt: "Retrato profesional de Jenisha Liz Cabán",
    aspectRatio: "4:5",
    priority: "P0",
    tone: "sand",
    sizes: "(max-width: 639px) 88vw, (max-width: 1023px) 36vw, 20vw",
    focalPoint: "50% 32%",
    sourcePolicy: "official-required",
    status: "pending",
    src: null,
  },
  "home-location": {
    id: "home-location",
    route: "/",
    title: "Ubicación oficial",
    publicDescription:
      "Espacio para fotografía real del exterior, entrada o señalización que ayude a llegar con confianza.",
    productionBrief:
      "Entrada, exterior o señalización real de Infinity Health Shared Spaces. Debe ayudar a reconocer la llegada, no sustituir el mapa.",
    alt: "Entrada de Infinity Health Shared Spaces en Arecibo",
    aspectRatio: "3:2",
    priority: "P2",
    tone: "sand",
    sizes: "(max-width: 1023px) 92vw, 44vw",
    focalPoint: "50% 50%",
    sourcePolicy: "official-required",
    status: "pending",
    src: null,
  },
  "services-metabolic": {
    id: "services-metabolic",
    route: "/servicios",
    title: "Optimización metabólica",
    publicDescription:
      "Espacio para fotografía oficial de orientación profesional o seguimiento organizado.",
    productionBrief:
      "Encuadre editorial distinto al Home, centrado en conversación, planificación o continuidad.",
    alt: "Orientación profesional del programa metabólico de Aurum Nova",
    aspectRatio: "3:2",
    priority: "P1",
    tone: "graphite",
    sizes: "(max-width: 767px) 92vw, (max-width: 1279px) 44vw, 36vw",
    focalPoint: "50% 50%",
    sourcePolicy: "official-required",
    status: "pending",
    src: null,
  },
  "services-laser": {
    id: "services-laser",
    route: "/servicios",
    title: "Láser Diodo",
    publicDescription: "Espacio para fotografía oficial del equipo real y sala clínica.",
    productionBrief:
      "Vista amplia o detalle complementario del equipo real, con suficiente espacio negativo para la composición de la tarjeta.",
    alt: "Sala y equipo de Láser Diodo de Aurum Nova",
    aspectRatio: "3:2",
    priority: "P0",
    tone: "sand",
    sizes: "(max-width: 767px) 92vw, (max-width: 1279px) 44vw, 31vw",
    focalPoint: "50% 50%",
    sourcePolicy: "official-required",
    status: "pending",
    src: null,
  },
  "services-facial": {
    id: "services-facial",
    route: "/servicios",
    title: "Facial profundo",
    publicDescription:
      "Espacio para fotografía oficial de sala, materiales o preparación facial.",
    productionBrief:
      "Composición editorial de materiales o sala real; puede utilizarse una imagen licenciada solo como apoyo si no representa falsamente el espacio o el equipo.",
    alt: "Sala y preparación del Facial Profundo Personalizado",
    aspectRatio: "3:2",
    priority: "P1",
    tone: "ivory",
    sizes: "(max-width: 767px) 92vw, (max-width: 1279px) 44vw, 25vw",
    focalPoint: "50% 50%",
    sourcePolicy: "licensed-editorial-allowed",
    status: "pending",
    src: null,
  },
  "metabolic-hero": {
    id: "metabolic-hero",
    route: "/programa-metabolico",
    title: "Orientación profesional",
    publicDescription:
      "Espacio reservado para una fotografía oficial de orientación y seguimiento metabólico.",
    productionBrief:
      "Orientación real dentro de la clínica, con privacidad. Evitar información clínica legible y narrativas centradas en apariencia corporal.",
    alt: "Orientación profesional y seguimiento metabólico en Aurum Nova",
    aspectRatio: "4:5",
    priority: "P0",
    tone: "ivory",
    sizes: "(max-width: 1023px) 92vw, 44vw",
    focalPoint: "50% 42%",
    sourcePolicy: "official-required",
    status: "pending",
    src: null,
    preload: true,
  },
  "laser-hero": {
    id: "laser-hero",
    route: "/laser-diodo",
    title: "Equipo real en Aurum Nova",
    publicDescription:
      "Espacio reservado para una fotografía oficial del equipo de láser dentro de la clínica.",
    productionBrief:
      "Hero vertical del equipo real en su sala. Evitar marcas o accesorios que no correspondan al servicio disponible.",
    alt: "Equipo de Láser Diodo dentro de Aurum Nova",
    aspectRatio: "4:5",
    priority: "P0",
    tone: "ivory",
    sizes: "(max-width: 1023px) 92vw, 44vw",
    focalPoint: "50% 48%",
    sourcePolicy: "official-required",
    status: "pending",
    src: null,
    preload: true,
  },
  "laser-secondary": {
    id: "laser-secondary",
    route: "/laser-diodo",
    title: "Sala clínica y equipo",
    publicDescription: "Espacio para fotografía secundaria del entorno real de láser.",
    productionBrief:
      "Encuadre horizontal complementario: sala, controles o preparación del equipo real. No repetir exactamente el hero.",
    alt: "Detalle de la sala clínica de Láser Diodo",
    aspectRatio: "3:2",
    priority: "P1",
    tone: "sand",
    sizes: "(max-width: 1023px) 92vw, 48vw",
    focalPoint: "50% 50%",
    sourcePolicy: "official-required",
    status: "pending",
    src: null,
  },
  "facial-hero": {
    id: "facial-hero",
    route: "/estetica-faciales",
    title: "Preparación facial real",
    publicDescription:
      "Espacio reservado para una fotografía oficial de sala, materiales y preparación facial.",
    productionBrief:
      "Hero vertical del espacio o preparación real. Una fotografía licenciada puede apoyar el tono, pero no debe presentarse como la clínica si no lo es.",
    alt: "Preparación del Facial Profundo Personalizado en Aurum Nova",
    aspectRatio: "4:5",
    priority: "P0",
    tone: "ivory",
    sizes: "(max-width: 1023px) 92vw, 44vw",
    focalPoint: "50% 45%",
    sourcePolicy: "licensed-editorial-allowed",
    status: "pending",
    src: null,
    preload: true,
  },
  "facial-secondary": {
    id: "facial-secondary",
    route: "/estetica-faciales",
    title: "Detalle de cuidado",
    publicDescription:
      "Espacio para fotografía oficial secundaria de materiales, camilla o preparación.",
    productionBrief:
      "Fotografía horizontal de textura, materiales o sala. No usar antes/después ni resultados retocados.",
    alt: "Detalle de materiales y preparación del cuidado facial",
    aspectRatio: "3:2",
    priority: "P1",
    tone: "sand",
    sizes: "(max-width: 1023px) 92vw, 48vw",
    focalPoint: "50% 50%",
    sourcePolicy: "licensed-editorial-allowed",
    status: "pending",
    src: null,
  },
  "enfoque-institucional": {
    id: "enfoque-institucional",
    route: "/nuestro-enfoque",
    title: "Experiencia Aurum Nova",
    publicDescription:
      "Espacio reservado para fotografía oficial del equipo real, recepción o conversación de evaluación.",
    productionBrief:
      "Equipo, recepción o conversación real que exprese el método: evaluar, personalizar, acompañar y medir.",
    alt: "Experiencia de evaluación y acompañamiento en Aurum Nova",
    aspectRatio: "3:2",
    priority: "P1",
    tone: "ivory",
    sizes: "(max-width: 1023px) 92vw, 46vw",
    focalPoint: "50% 45%",
    sourcePolicy: "official-required",
    status: "pending",
    src: null,
  },
} as const satisfies Record<string, WebsiteMediaSlot>;

export type WebsiteMediaSlotId = keyof typeof websiteMediaSlots;

export function getWebsiteMediaSlot(id: string): WebsiteMediaSlot | undefined {
  return websiteMediaSlots[id as WebsiteMediaSlotId];
}

/** True once a slot has an approved official photo. Layouts use it to drop
 *  their photo column instead of showing an empty frame. */
export function hasApprovedMedia(id: string): boolean {
  const slot = getWebsiteMediaSlot(id);
  return slot?.status === "approved" && Boolean(slot.src);
}

export const websiteMediaSlotList = Object.values(websiteMediaSlots);
