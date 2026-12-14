import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import CTABanner from "@/components/ui/CTABanner";
import MedicalDisclaimer from "@/components/ui/MedicalDisclaimer";
import { defaultShareImages } from "@/lib/seo";
import { AlertCircle, CheckCircle2, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Seguridad y elegibilidad",
  description:
    "Cómo Aurum Nova revisa elegibilidad, criterios de seguridad y próximos pasos antes de iniciar un servicio activo.",
  alternates: { canonical: `${siteConfig.url}/seguridad-elegibilidad` },
  openGraph: {
    images: defaultShareImages,
    title: "Seguridad y elegibilidad | Aurum Nova",
    description:
      "Evaluación, criterios de seguridad y expectativas responsables para los servicios activos de Aurum Nova.",
    url: `${siteConfig.url}/seguridad-elegibilidad`,
    siteName: siteConfig.name,
    locale: siteConfig.ogLocale,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Seguridad y elegibilidad | Aurum Nova",
    description:
      "Evaluación, criterios de seguridad y expectativas responsables.",
  },
};

const safetyProtocol = [
  "Revisamos el servicio de interés y el objetivo principal.",
  "Identificamos contraindicaciones generales y situaciones que requieren cautela.",
  "Explicamos preparación, expectativas y cuidado posterior cuando aplica.",
  "Confirmamos si la ruta sugerida tiene sentido antes de iniciar.",
  "Orientamos próximos pasos si el caso requiere otro tipo de atención.",
];

const serviceNotes = [
  {
    title: "Optimización Metabólica",
    text: "No se prometen resultados. El proceso requiere evaluación profesional, seguimiento y expectativas realistas.",
  },
  {
    title: "Láser Diodo",
    text: "La reducción del vello es progresiva y depende de zona, piel, características del vello y adherencia.",
  },
  {
    title: "Facial Profundo Personalizado",
    text: "Es un servicio estético y de bienestar; no sustituye evaluación dermatológica ante condiciones médicas de piel.",
  },
];

export default function SeguridadElegibilidadPage() {
  return (
    <>
      <PageHero
        badge="Seguridad y elegibilidad"
        title="Primero seguridad,"
        highlight="después el plan"
        subtitle="La evaluación ayuda a confirmar si un servicio puede aplicar a tu caso, qué expectativas son responsables y cuándo conviene posponer o coordinar otro tipo de atención."
        ctaText="Coordinar evaluación"
        ctaMessage="Hola, quiero coordinar una evaluación en Aurum Nova Wellness Clinic."
        disclaimer="No todos los pacientes califican para todos los servicios."
      />

      <section className="section-padding bg-white">
        <div className="container-max grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <span className="mb-3 inline-block text-xs font-semibold uppercase text-[#7A5A12]">
              Protocolo
            </span>
            <h2 className="mb-4 text-3xl font-semibold leading-[1.08] text-[#171717] sm:text-4xl">
              Lo que revisamos antes de iniciar
            </h2>
            <p className="text-base leading-relaxed text-[#68645D]">
              La seguridad no se maneja como letra pequeña. Se revisa desde el
              primer contacto y se confirma durante la evaluación.
            </p>
          </div>

          <ol className="grid gap-3">
            {safetyProtocol.map((item, index) => (
              <li
                key={item}
                className="flex items-center gap-3 rounded-lg border border-[#E6E0D5] bg-[#F7F5F0] px-4 py-3 text-sm text-[#171717]"
              >
                <span className="w-7 shrink-0 text-center text-xs font-semibold text-[#7A5A12]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {item}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-padding bg-[#F7F5F0]">
        <div className="container-max">
          <div className="mb-8 max-w-2xl">
            <span className="mb-3 inline-block text-xs font-semibold uppercase text-[#7A5A12]">
              Por servicio
            </span>
            <h2 className="text-3xl font-semibold leading-[1.08] text-[#171717] sm:text-4xl">
              Expectativas responsables para las rutas activas
            </h2>
          </div>
          <div className="grid gap-5 lg:grid-cols-3">
            {serviceNotes.map((note) => (
              <article
                key={note.title}
                className="rounded-lg border border-[#E6E0D5] bg-white p-5"
              >
                <CheckCircle2 className="h-5 w-5 text-[#B99B55]" />
                <h3 className="mt-4 text-lg font-semibold text-[#171717]">{note.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#68645D]">{note.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-8 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="container-max max-w-2xl">
          <div className="flex items-start gap-3 rounded-lg border border-[#E6E0D5] bg-[#F7F5F0] p-5">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#B99B55]" />
            <div className="space-y-2 text-sm leading-relaxed text-[#68645D]">
              <p>
                <strong className="text-[#171717]">Aviso importante:</strong>{" "}
                Aurum Nova no es un servicio de emergencias. Ante síntomas
                urgentes, llama al 911 o acude al área de emergencias más cercana.
              </p>
              <p>
                Evita enviar diagnósticos, medicamentos, laboratorios o detalles
                clínicos sensibles por WhatsApp. El primer mensaje debe ser solo
                para coordinar disponibilidad.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-8 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="container-max max-w-2xl">
          <div className="mb-4 flex items-center gap-3">
            <ShieldCheck className="h-5 w-5 text-[#B99B55]" />
            <h2 className="text-xl font-semibold text-[#171717]">Aviso médico general</h2>
          </div>
          <MedicalDisclaimer variant="box" />
        </div>
      </section>

      <CTABanner
        title="¿Tienes dudas sobre si calificas?"
        subtitle="Contáctanos con un mensaje general y el equipo te orienta sobre disponibilidad y próximos pasos."
        ctaText="Coordinar evaluación"
        ctaMessage="Hola, quiero coordinar una evaluación en Aurum Nova Wellness Clinic."
        variant="dark"
      />
    </>
  );
}
