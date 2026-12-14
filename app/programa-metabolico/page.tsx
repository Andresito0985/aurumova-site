import type { Metadata } from "next";
// Refactored /programa-metabolico flow — clinical editorial visual system.
//
// Page narrative: "No es solo bajar peso. Es evaluar, personalizar,
// acompañar y medir." Compact sections, each carrying one main idea.
//
// Sections removed from this page (files retained in repo for future use):
//   - MetabolicWhatIs           → folded into MetabolicHowWeWork
//   - MetabolicWho              → folded into MetabolicSafetyEligibility
//   - MetabolicIncludes         → folded into MetabolicHowWeWork
//   - MetabolicDashboard        → replaced by MetabolicDashboardSection
//   - MetabolicSafety           → folded into MetabolicSafetyEligibility
//   - MetabolicCompounding      → folded into MetabolicSafetyEligibility
//   - MetabolicCalculatorLinks  → demoted; calculators have their own routes
//   - MetabolicProgressCalculator → demoted; available on its own surface
//   - Related-resource card to /evaluacion-metabolica-avanzada → demoted

import MetabolicHero from "@/components/sections/programa-metabolico/MetabolicHero";
import MetabolicHowWeWork from "@/components/sections/programa-metabolico/MetabolicHowWeWork";
import MetabolicPricing from "@/components/sections/programa-metabolico/MetabolicPricing";
import MetabolicSafetyEligibility from "@/components/sections/programa-metabolico/MetabolicSafetyEligibility";
import FAQSection from "@/components/sections/FAQSection";
import MetabolicLeadForm from "@/components/forms/MetabolicLeadForm";
import ServiceNavigator from "@/components/sections/ServiceNavigator";
import CTABanner from "@/components/ui/CTABanner";
import { defaultShareImages } from "@/lib/seo";
import { siteConfig, siteUrl } from "@/content/site";

export const metadata: Metadata = {
  title: "Optimización Metabólica",
  description:
    "Programa de Optimización Metabólica en Arecibo con evaluación profesional, orientación individual, seguimiento organizado y expectativas responsables.",
  keywords: [
    "optimización metabólica", "programa metabólico Arecibo", "seguimiento metabólico",
    "manejo de peso Arecibo", "evaluación profesional Arecibo",
  ],

  alternates: { canonical: siteUrl("/programa-metabolico") },
  openGraph: {
    images: defaultShareImages,
    title: "Optimización Metabólica | Aurum Nova",
    description: "Programa de Optimización Metabólica con evaluación profesional, orientación individual y seguimiento organizado en Arecibo.",
    url: siteUrl("/programa-metabolico"),
    siteName: siteConfig.name,
    locale: siteConfig.ogLocale,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Optimización Metabólica | Aurum Nova",
    description: "Evaluación profesional, orientación individual y seguimiento organizado.",
  },
};

const faqs = [
  {
    question: "¿Quién determina si soy candidato para el programa?",
    answer:
      "La candidatura se revisa durante la evaluación profesional. Depende de tu historial, objetivos, condiciones, medicamentos actuales y criterios de seguridad aplicables. No existe forma responsable de confirmarla sin evaluación.",
  },
  {
    question: "¿Incluye componentes médicos automáticamente?",
    answer:
      "No. Esta página presenta evaluación profesional, orientación y seguimiento. Cualquier componente clínico adicional, si aplica, requiere evaluación, documentación válida y los acuerdos profesionales correspondientes. No todos los pacientes califican para todo.",
  },
  {
    question: "¿Qué tan rápido voy a perder peso?",
    answer:
      "Aurum Nova no garantiza pérdida de peso, velocidad de progreso ni resultados específicos. El proceso ofrece estructura, orientación y seguimiento; la respuesta depende de múltiples factores individuales.",
  },
  {
    question: "¿Ordenan laboratorios desde el programa?",
    answer:
      "No anunciamos órdenes de laboratorio como servicio activo confirmado desde esta página. Si una evaluación identifica necesidad de información adicional, el equipo orienta los próximos pasos responsables según corresponda.",
  },
  {
    question: "¿Cuánto tiempo dura el programa?",
    answer:
      "El punto de partida es un programa mensual. La continuidad se revisa según objetivos, adherencia, tolerancia y progreso observado.",
  },
  {
    question: "¿Tengo que hacer dieta o ejercicio para que funcione?",
    answer:
      "El programa no reemplaza hábitos saludables. La orientación puede incluir educación sobre alimentación, hidratación, actividad y rutinas realistas según tu punto de partida.",
  },
  {
    question: "¿Puedo estar en el programa si tengo diabetes o hipertensión?",
    answer:
      "Algunas condiciones requieren evaluación más cuidadosa o coordinación con profesionales externos. Informa tu historial y medicamentos durante la coordinación y evita enviar detalles sensibles por WhatsApp.",
  },
  {
    question: "¿Qué pasa si no tolero algún elemento del protocolo?",
    answer:
      "El seguimiento existe precisamente para revisar tolerancia, comodidad y adherencia. Si algo no es apropiado, se ajusta el proceso o se orienta el próximo paso responsable.",
  },
  {
    question: "¿Cómo empiezo? ¿Hay que pagar la evaluación?",
    answer:
      "El primer paso es contactarnos por WhatsApp o el formulario de esta página. Te informamos disponibilidad, horarios y qué esperar antes de coordinar la evaluación.",
  },
];

const CTA_MESSAGE =
  "Hola, quiero coordinar una evaluación para el Programa de Optimización Metabólica de Aurum Nova.";

/**
 * Programa Metabólico — clinical editorial visual system.
 *
 *   1. MetabolicHero               — warm hero + official editorial slot
 *   2. MetabolicHowWeWork          — Evaluamos / Personalizamos / Acompañamos / Medimos
 *   3. MetabolicPricing            — price baseline without medication claims
 *   4. MetabolicSafetyEligibility  — safety and eligibility
 *   5. FAQSection                  — FAQ list
 *   6. MetabolicLeadForm + CTABanner — final conversion surface
 */
export default function ProgramaMetabolicoPage() {
  return (
    <>
      <MetabolicHero />
      <MetabolicHowWeWork />
      <MetabolicPricing />
      <MetabolicSafetyEligibility />
      <FAQSection
        faqs={faqs}
        title="Preguntas frecuentes sobre el programa"
        subtitle="Respuestas claras sobre elegibilidad, terapias, seguridad y qué esperar del proceso."
        variant="light"
      />
      <ServiceNavigator currentHref="/programa-metabolico" />
      <MetabolicLeadForm />
      <CTABanner
        title="El primer paso es la evaluación"
        subtitle="La evaluación ayuda a ordenar objetivos, seguridad y próximos pasos antes de iniciar."
        ctaText="Coordinar evaluación"
        ctaMessage={CTA_MESSAGE}
        variant="dark"
      />
    </>
  );
}
