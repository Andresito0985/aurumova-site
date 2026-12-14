// Aurum Nova — official service visual identity map.
//
// This is the single source of truth for how each service should be
// represented visually across the site:
//   - the motif (SVG glyph) rendered on /servicios cards and quick selector
//   - the recommended large signature visual for each service page
//   - the current asset readiness status
//   - per-service compliance notes
//
// Compliance posture:
//   - No medical claims encoded here.
//   - "Avoid syringe as focal point" for inyectables.
//   - "Educativo · orientativo" framing across the board.
//   - "Resultados pueden variar" is implicit on every service.

export type ServiceCategory =
  | "metabolismo"
  | "estetica-tecnologica"
  | "skin-glow"
  | "brows-beauty"
  | "wellness-clinico"
  | "apoyo-nutricional";

/**
 * Visual motif rendered for the service on /servicios cards. Each motif is
 * a small SVG glyph living in `components/services/ServiceMotif.tsx`. Motifs
 * are compliance-safe (no syringes, no body-ideal imagery, no patient
 * faces).
 */
export type ServiceMotif =
  | "dashboard"
  | "biomarker"
  | "clipboard"
  | "machine"
  | "skin"
  | "droplet"
  | "brow-arc"
  | "pulse"
  | "iv"
  | "plate"
  | "wellness"
  | "hair"
  | "chart";

export type VisualType =
  | "dashboard"
  | "machine"
  | "gallery"
  | "menu"
  | "skin"
  | "wellness"
  | "nutrition"
  | "abstract";

export type OfficialVisualStatus =
  | "ready"
  | "needs-official-asset"
  | "css-mockup-ready";

/**
 * Photo-ready image slot for a service card on /servicios.
 *
 * When `undefined`, the card renders the editorial cream frame with the
 * service motif (compliance-safe fallback). When set, the card swaps in a
 * real `<Image>` element. **Only fill this once the asset has been
 * approved** — there is no broken-image state by design.
 *
 * Convention for `src`: `/images/services/<service-id>/<filename>` so the
 * folder structure mirrors the service catalog.
 */
export interface OfficialServiceImage {
  /** Public path (must exist in /public/images/...). */
  src: string;
  /** Required, descriptive alt text. */
  alt: string;
  /** Optional CSS object-position fine-tuning, e.g. "70% center". */
  objectPosition?: string;
}

export interface ServiceVisualEntry {
  id: string;
  serviceName: string;
  /** Short label for chips / compact cards. */
  shortLabel: string;
  /** One-line goal copy (orientative, never a promise). */
  goal: string;
  /** Two-line description for medium / large cards. */
  description: string;
  /** Canonical site route. */
  route: string;
  category: ServiceCategory;
  /** Recommended visual class for the service's own page. */
  visualType: VisualType;
  /** Motif used on /servicios cards. */
  motif: ServiceMotif;
  /** Current state of the official visual asset. */
  officialVisualStatus: OfficialVisualStatus;
  /** Short prose describing the recommended visual for the service page. */
  recommendedVisual: string;
  /** If an asset still needs to be produced or commissioned. */
  assetNeeded?: string;
  /** Per-service compliance reminders. */
  complianceNotes?: string;
  /** Which visual tier this service occupies on /servicios. */
  tier: "featured" | "boutique" | "support";
  /**
   * OFFICIAL IMAGE SLOT — leave undefined until an approved photograph
   * exists at /public/images/services/<service-id>/.... When set, the
   * /servicios card replaces its editorial motif frame with this image.
   * Never reference a file that doesn't yet exist (no broken images).
   */
  officialImage?: OfficialServiceImage;
}

export interface ServiceCategoryDescriptor {
  id: ServiceCategory | "all";
  shortLabel: string;
  longLabel: string;
}

/**
 * Categories used by ServiceQuickSelector chips. "all" is the default
 * (renders every service). The other 6 categories match the strategic
 * groupings agreed in the visual system audit.
 */
export const serviceCategories: ServiceCategoryDescriptor[] = [
  { id: "all", shortLabel: "Todos", longLabel: "Todos los servicios" },
  {
    id: "metabolismo",
    shortLabel: "Metabolismo",
    longLabel: "Programas y evaluación metabólica",
  },
  {
    id: "estetica-tecnologica",
    shortLabel: "Láser",
    longLabel: "Estética tecnológica",
  },
  {
    id: "skin-glow",
    shortLabel: "Skin",
    longLabel: "Skin & Glow",
  },
  {
    id: "brows-beauty",
    shortLabel: "Brows",
    longLabel: "Brows & Beauty boutique",
  },
  {
    id: "wellness-clinico",
    shortLabel: "Wellness",
    longLabel: "Wellness clínico",
  },
  {
    id: "apoyo-nutricional",
    shortLabel: "Nutrición",
    longLabel: "Apoyo nutricional y seguimiento",
  },
];

export const serviceVisuals: ServiceVisualEntry[] = [
  // ── Metabolismo ─────────────────────────────────────────────────────────
  {
    id: "programa-metabolico",
    serviceName: "Programa Metabólico Integral",
    shortLabel: "Programa Metabólico",
    goal: "Quiero trabajar mi peso y salud metabólica",
    description:
      "Evaluación clínica, plan individualizado, seguimiento y apoyo terapéutico si cualificas según historial y criterio clínico.",
    route: "/programa-metabolico",
    category: "metabolismo",
    visualType: "dashboard",
    motif: "dashboard",
    officialVisualStatus: "css-mockup-ready",
    recommendedVisual:
      "Aurum Nova dashboard — chips de etapas del programa, métricas (peso, IMC, cintura, adherencia) y, cuando aplique, curva de progreso o CGM.",
    assetNeeded:
      "Fotografía oficial de sala de evaluación + futuras métricas reales (cuando estén disponibles).",
    complianceNotes:
      "Nunca prometer pérdida de peso garantizada. Requiere evaluación médica; no todos los pacientes califican.",
    tier: "featured",
    // Official image slot: replace with approved clinic photography.
    // Suggested asset: editorial consultation-room photo (no patient face).
    // Path convention: /images/services/programa-metabolico/consultation.jpg
    // officialImage: { src: "/images/services/programa-metabolico/consultation.jpg", alt: "Sala de evaluación clínica en Aurum Nova." },
  },
  {
    id: "evaluacion-metabolica-avanzada",
    serviceName: "Evaluación Metabólica Avanzada",
    shortLabel: "Evaluación Avanzada",
    goal: "Quiero entender mi metabolismo con precisión clínica",
    description:
      "Selección personalizada de paneles según tu perfil — más allá de un panel general. Educativa, orientativa y supeditada a evaluación clínica.",
    route: "/evaluacion-metabolica-avanzada",
    category: "metabolismo",
    visualType: "dashboard",
    motif: "biomarker",
    officialVisualStatus: "ready",
    recommendedVisual:
      "Mapa de biomarcadores (DeviceDashboardMockup con heroBiomarkerChips). Lab requisition mockup CSS para una sección futura.",
    complianceNotes:
      "No todos los pacientes requieren todos los marcadores. La selección es individualizada durante la evaluación.",
    tier: "featured",
    // Official image slot: replace with approved clinic photography.
    // Suggested asset: lab requisition / panel mockup styled photo, OR an
    // anonymous CGM-on-arm shot. Avoid lab logos or third-party branding.
    // officialImage: { src: "/images/services/evaluacion-metabolica-avanzada/panel.jpg", alt: "Selección de paneles metabólicos." },
  },
  {
    id: "perfil-metabolico",
    serviceName: "Perfil Metabólico",
    shortLabel: "Perfil Metabólico",
    goal: "Quiero un panel base de mi perfil metabólico",
    description:
      "Perfil base orientativo para conocer tu estado metabólico inicial antes de definir un plan clínico.",
    route: "/perfil-metabolico",
    category: "metabolismo",
    visualType: "dashboard",
    motif: "dashboard",
    officialVisualStatus: "needs-official-asset",
    recommendedVisual:
      "Mini dashboard con chips de paneles incluidos + footer compliance.",
    complianceNotes:
      "Educativo y orientativo. No es diagnóstico. La selección final depende de evaluación clínica.",
    tier: "support",
  },
  {
    id: "quiz-metabolico",
    serviceName: "Quiz de Perfil Metabólico",
    shortLabel: "Quiz metabólico",
    goal: "No sé por dónde empezar",
    description:
      "Herramienta orientativa para entender tu punto de partida antes de solicitar orientación clínica.",
    route: "/quiz-metabolico",
    category: "metabolismo",
    visualType: "abstract",
    motif: "clipboard",
    officialVisualStatus: "css-mockup-ready",
    recommendedVisual:
      "Pantalla del quiz mostrando paso y barra de progreso (visualización editorial, no captura de UI real).",
    complianceNotes:
      "Es orientativo y no diagnostica. La candidatura final requiere evaluación clínica.",
    tier: "support",
  },

  // ── Estética tecnológica ────────────────────────────────────────────────
  {
    id: "laser-diodo",
    serviceName: "Láser Diodo High-Tech",
    shortLabel: "Láser Diodo",
    goal: "Quiero reducir vello no deseado",
    description:
      "Planes por zona y paquetes personalizados para rostro y cuerpo, con orientación según piel, zona y objetivos.",
    route: "/laser-diodo",
    category: "estetica-tecnologica",
    visualType: "machine",
    motif: "machine",
    officialVisualStatus: "ready",
    recommendedVisual:
      "Fotografía oficial HD del equipo (laser-machine-02-clean.png) + handpiece y enfriamiento. Galería de antes/después en formato premium.",
    complianceNotes:
      "Nunca decir 'indoloro' ni prometer eliminación permanente. Reducción progresiva, según evaluación por zona.",
    tier: "featured",
    // Official image slot: an approved laser asset already exists in
    // /public/images/laser/machine/. Plug in directly:
    officialImage: {
      src: "/images/laser/machine/laser-machine-02-clean.png",
      alt: "Equipo de láser diodo en sala clínica privada de Aurum Nova.",
      objectPosition: "center center",
    },
  },

  // ── Skin & Glow ─────────────────────────────────────────────────────────
  {
    id: "faciales-hydrafacial",
    serviceName: "Faciales Profundos & Hydrafacial",
    shortLabel: "Faciales & Hydrafacial",
    goal: "Quiero un facial profesional para mi piel",
    description:
      "Limpieza facial profunda, Hydrafacial, skin glow facial, mantenimiento y pre-evento. Protocolos según tipo de piel y evaluación.",
    route: "/faciales-hydrafacial",
    category: "skin-glow",
    visualType: "skin",
    motif: "droplet",
    officialVisualStatus: "css-mockup-ready",
    recommendedVisual:
      "Visualización editorial de hidratación (ripples + droplets) + futura fotografía oficial de equipo Hydrafacial.",
    assetNeeded:
      "Fotografía oficial del equipo Hydrafacial en sala (no rostro de paciente).",
    complianceNotes:
      "Los faciales son servicios estéticos, no tratamientos médicos. No prometer cura de acné/melasma/rosácea/dermatitis.",
    tier: "boutique",
    // Official image slot: replace with approved Hydrafacial device photo
    // or close-up of treatment tools (no patient face).
    // Path convention: /images/services/faciales-hydrafacial/device.jpg
    // officialImage: { src: "/images/services/faciales-hydrafacial/device.jpg", alt: "Equipo Hydrafacial en sala clínica de Aurum Nova." },
  },
  {
    id: "skin-glow",
    serviceName: "Skin & Glow",
    shortLabel: "Skin & Glow",
    goal: "Quiero mejorar apariencia y luminosidad",
    description:
      "Wellness médico-estético orientado a piel, glow y cuidado integral, con expectativas realistas.",
    route: "/skin-glow",
    category: "skin-glow",
    visualType: "skin",
    motif: "skin",
    officialVisualStatus: "needs-official-asset",
    recommendedVisual:
      "Mockup editorial de barrera cutánea / sun-glow rays. Cuando el servicio crezca, fotografía oficial de protocolo.",
    complianceNotes:
      "Sin procedimientos estéticos invasivos. Resultados pueden variar.",
    tier: "boutique",
    // Official image slot: approved skin-care detail or treatment-room
    // ambient. NO model body-ideal imagery, NO before/after skin photos.
    // officialImage: { src: "/images/services/skin-glow/room.jpg", alt: "Sala de cuidado de piel en Aurum Nova." },
  },

  // ── Brows & Beauty ──────────────────────────────────────────────────────
  {
    id: "brows-cejas",
    serviceName: "Cejas & Brow Wellness",
    shortLabel: "Brows & Lashes",
    goal: "Quiero diseño y cuidado de cejas y pestañas",
    description:
      "Brow shaping, brow tint, brow lamination y lash lifting. Boutique brow menu para realzar tu forma natural.",
    route: "/brows-cejas",
    category: "brows-beauty",
    visualType: "menu",
    motif: "brow-arc",
    officialVisualStatus: "css-mockup-ready",
    recommendedVisual:
      "Boutique brow menu (ServiceMenuEditorial) + EditorialFrame por servicio. Galería oficial de cejas cuando exista fotografía.",
    assetNeeded:
      "Fotografía editorial de detalle de cejas (sin rostros identificables).",
    complianceNotes:
      "No prometer simetría perfecta ni resultados permanentes.",
    tier: "boutique",
    // Official image slot: close-up brow / lash detail. NO full face,
    // NO identifiable patient. Editorial framing only.
    // officialImage: { src: "/images/services/brows-cejas/detail.jpg", alt: "Detalle editorial de cejas trabajadas en Aurum Nova." },
  },

  // ── Wellness clínico ────────────────────────────────────────────────────
  {
    id: "inyectables-metabolicos",
    serviceName: "Inyectables Metabólicos",
    shortLabel: "Inyectables",
    goal: "Busco apoyo wellness supervisado",
    description:
      "Opciones de apoyo metabólico y wellness que requieren evaluación, elegibilidad y prescripción cuando aplique.",
    route: "/inyectables-metabolicos",
    category: "wellness-clinico",
    visualType: "wellness",
    motif: "pulse",
    officialVisualStatus: "needs-official-asset",
    recommendedVisual:
      "Wellness pulse / abstract support motif. Evitar la jeringa como visual principal.",
    assetNeeded:
      "Foto editorial de sala clínica (sin jeringa en primer plano).",
    complianceNotes:
      "Sujeto a evaluación y prescripción. Los formulados no son aprobados por FDA. Nunca presentar como diet shot.",
    tier: "support",
  },
  {
    id: "sueroterapia",
    serviceName: "Sueroterapia Médica",
    shortLabel: "Sueroterapia",
    goal: "Quiero hidratación y soporte wellness",
    description:
      "Protocolos IV como NAD+ y Myers según objetivos, tolerancia, historial y evaluación profesional.",
    route: "/sueroterapia",
    category: "wellness-clinico",
    visualType: "wellness",
    motif: "iv",
    officialVisualStatus: "needs-official-asset",
    recommendedVisual:
      "IV droplet abstracto cálido. Evitar estética hospitalaria fría.",
    assetNeeded:
      "Fotografía editorial cálida de sala de sueroterapia (sin paciente reconocible).",
    complianceNotes:
      "No curar fatiga ni enfermedad. En pacientes seleccionados, según tolerancia y evaluación.",
    tier: "support",
  },
  {
    id: "wellness-mujer",
    serviceName: "Wellness Mujer",
    shortLabel: "Wellness Mujer",
    goal: "Apoyo integral para bienestar femenino",
    description:
      "Acompañamiento para metas de energía, composición corporal, hábitos, estética y bienestar femenino.",
    route: "/wellness-mujer",
    category: "wellness-clinico",
    visualType: "wellness",
    motif: "wellness",
    officialVisualStatus: "needs-official-asset",
    recommendedVisual:
      "Mapa hormonal-metabólico abstracto (no body-ideal imagery).",
    complianceNotes:
      "Sin imágenes de cuerpo ideal. Sin promesas de fertilidad ni hormonas como cura.",
    tier: "support",
  },
  {
    id: "wellness-hombre",
    serviceName: "Wellness Hombre",
    shortLabel: "Wellness Hombre",
    goal: "Optimizar energía y bienestar masculino",
    description:
      "Enfoque integral para hombres con metas de rendimiento, composición corporal, energía y seguimiento clínico.",
    route: "/wellness-hombre",
    category: "wellness-clinico",
    visualType: "wellness",
    motif: "wellness",
    officialVisualStatus: "needs-official-asset",
    recommendedVisual:
      "Wellness pulse masculino, no body-ideal. Métricas clínicas abstractas.",
    complianceNotes:
      "Sin promesas de testosterona, sin body-ideal imagery, según evaluación.",
    tier: "support",
  },
  {
    id: "hair-support",
    serviceName: "Hair Support",
    shortLabel: "Hair Support",
    goal: "Me preocupa la salud capilar",
    description:
      "Apoyo orientativo para metas de cabello y bienestar, según evaluación, historial y necesidades individuales.",
    route: "/hair-support",
    category: "wellness-clinico",
    visualType: "abstract",
    motif: "hair",
    officialVisualStatus: "needs-official-asset",
    recommendedVisual:
      "Strands wellness abstracto, no antes/después de pérdida capilar.",
    complianceNotes:
      "No prometer crecimiento capilar. No exagerar claims de pérdida de cabello.",
    tier: "support",
  },

  // ── Apoyo nutricional ───────────────────────────────────────────────────
  {
    id: "nutricion",
    serviceName: "Nutrición Personalizada",
    shortLabel: "Nutrición",
    goal: "Necesito estructura para comer mejor",
    description:
      "Guía nutricional práctica para acompañar metas metabólicas, energía, adherencia y cambios sostenibles.",
    route: "/nutricion",
    category: "apoyo-nutricional",
    visualType: "nutrition",
    motif: "plate",
    officialVisualStatus: "needs-official-asset",
    recommendedVisual:
      "Plato metabólico / macro balance editorial (CSS). Futura fotografía oficial de plato.",
    complianceNotes:
      "No promesas de dieta milagro. Adaptación según evaluación y adherencia.",
    tier: "support",
  },
  {
    id: "coaching-seguimiento",
    serviceName: "Coaching y Seguimiento",
    shortLabel: "Coaching",
    goal: "Quiero mantenerme consistente",
    description:
      "Acompañamiento con métricas, ajustes, hábitos y seguimiento para sostener el progreso de forma realista.",
    route: "/coaching-seguimiento",
    category: "apoyo-nutricional",
    visualType: "abstract",
    motif: "chart",
    officialVisualStatus: "css-mockup-ready",
    recommendedVisual:
      "Mini gráfico de seguimiento con barras de adherencia y hábitos.",
    complianceNotes:
      "Resultados pueden variar según adherencia y respuesta individual.",
    tier: "support",
  },
];

/** Helper: services filtered by tier, preserving the catalog order. */
export function getServicesByTier(tier: ServiceVisualEntry["tier"]) {
  return serviceVisuals.filter((s) => s.tier === tier);
}

/** Helper: services filtered by category (or all). */
export function getServicesByCategory(category: ServiceCategory | "all") {
  if (category === "all") return serviceVisuals;
  return serviceVisuals.filter((s) => s.category === category);
}

export const SERVICIOS_WHATSAPP_MESSAGE =
  "Hola, quiero orientación para escoger el servicio adecuado en Aurum Nova Wellness Clinic. Mi objetivo principal es: ___.";
