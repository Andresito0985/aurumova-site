import type { Metadata } from "next";
import { ClipboardList, LineChart, MessageCircle, ShieldCheck, Stethoscope, UserCheck } from "lucide-react";
import CTABanner from "@/components/ui/CTABanner";
import MedicalDisclaimer from "@/components/ui/MedicalDisclaimer";
import PageHero from "@/components/sections/PageHero";
import EditorialMediaSlot from "@/components/media/EditorialMediaSlot";
import { hasApprovedMedia } from "@/content/media";
import ProcessSteps from "@/components/sections/ProcessSteps";
import SectionHeading from "@/components/sections/SectionHeading";
import { defaultShareImages } from "@/lib/seo";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Nuestro enfoque",
  description:
    "Conoce el enfoque de Aurum Nova en Arecibo: evaluación, personalización, acompañamiento, medición y coordinación responsable.",
  alternates: { canonical: `${siteConfig.url}/nuestro-enfoque` },
  openGraph: {
    images: defaultShareImages,
    title: "Nuestro enfoque | Aurum Nova",
    description:
      "Evaluación, personalización, acompañamiento y medición responsable en Aurum Nova.",
    url: `${siteConfig.url}/nuestro-enfoque`,
    siteName: siteConfig.name,
    locale: siteConfig.ogLocale,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nuestro enfoque | Aurum Nova",
    description:
      "Evaluación, personalización, acompañamiento y medición responsable.",
  },
};

const principles = [
  {
    icon: ClipboardList,
    title: "Evaluación antes de comenzar",
    text: "El primer paso es entender el objetivo, el contexto y los criterios de seguridad.",
  },
  {
    icon: UserCheck,
    title: "Elegibilidad individual",
    text: "No todos los pacientes califican para todos los servicios; cada caso se revisa con claridad.",
  },
  {
    icon: Stethoscope,
    title: "Plan orientado por criterio profesional",
    text: "La recomendación se ajusta al servicio, la respuesta individual y las expectativas reales.",
  },
  {
    icon: LineChart,
    title: "Seguimiento estructurado",
    text: "El proceso se acompaña y documenta para ajustar cuando sea necesario.",
  },
  {
    icon: MessageCircle,
    title: "Comunicación clara",
    text: "El equipo orienta próximos pasos y evita promesas que no se puedan sostener responsablemente.",
  },
  {
    icon: ShieldCheck,
    title: "Entorno privado",
    text: "La experiencia está diseñada para una atención discreta, organizada y profesional en Arecibo.",
  },
];

const methodSteps = [
  {
    title: "Evaluamos",
    text: "Escuchamos objetivos, contexto, historial relevante y criterios básicos de seguridad.",
  },
  {
    title: "Personalizamos",
    text: "La recomendación se ajusta al servicio, elegibilidad, tolerancia y expectativas reales.",
  },
  {
    title: "Acompañamos",
    text: "La experiencia incluye orientación, preparación, instrucciones y seguimiento cuando corresponde.",
  },
  {
    title: "Medimos",
    text: "Revisamos progreso, respuesta y continuidad para decidir próximos pasos responsables.",
  },
];

export default function NuestroEnfoquePage() {
  return (
    <>
      <PageHero
        badge="Nuestro Enfoque"
        title="Evaluamos antes de recomendar"
        highlight="y acompañamos después"
        subtitle="Aurum Nova es un centro de seguimiento y optimización clínica: escuchar, evaluar, personalizar, implementar, acompañar, medir y coordinar."
        ctaText="Coordinar evaluación"
        ctaMessage="Hola, quiero coordinar una evaluación en Aurum Nova Wellness Clinic y conocer su enfoque."
        secondaryCtaText="Conocer servicios"
        secondaryCtaHref="/#servicios"
      />

      <section className="section-padding bg-white">
        <div className="container-max">
          <SectionHeading
            eyebrow="Principios de atención"
            title="Lo que debe sentirse claro antes de iniciar."
            subtitle="Evaluación antes que venta, continuidad antes que volumen y prudencia antes que promesa."
            className="mb-10"
          />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {principles.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="rounded-2xl border border-[#E8E4DA] bg-[#FAF8F4] p-6"
                >
                  <span className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#A8872E] ring-1 ring-[#E8E4DA]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="text-base font-semibold text-[#1A1A1A]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#6B6B6B]">{item.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-padding bg-[#F7F5F0]">
        <div className={`container-max grid items-center gap-8 ${hasApprovedMedia("enfoque-institucional") ? "lg:grid-cols-[0.95fr_1.05fr]" : ""}`}>
          <EditorialMediaSlot
            category="enfoque-institucional"
          />
          <div className={hasApprovedMedia("enfoque-institucional") ? undefined : "max-w-3xl"}>
            <SectionHeading
              eyebrow="Método Aurum Nova"
              title="Evaluamos. Personalizamos. Acompañamos. Medimos."
              subtitle="El método resume la forma pública de trabajar: un proceso organizado antes, durante y después."
              className="mb-6"
            />
            <ProcessSteps steps={methodSteps} />
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-max max-w-3xl">
          <SectionHeading
            eyebrow="Compromiso"
            title="Información educativa, criterio individual."
            subtitle="Las recomendaciones finales, protocolos, frecuencia y elegibilidad dependen de evaluación individual y criterio profesional. Los resultados pueden variar."
            className="mb-6"
          />
          <MedicalDisclaimer variant="box" />
        </div>
      </section>

      <CTABanner
        title="Conoce tu próximo paso"
        subtitle="La evaluación ayuda a ordenar prioridades y confirmar si un servicio puede aplicar a tu caso."
        ctaText="Coordinar evaluación"
        ctaMessage="Hola, quiero coordinar una evaluación en Aurum Nova Wellness Clinic."
        variant="cream"
      />
    </>
  );
}
