import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MessageCircle, ShieldCheck } from "lucide-react";
import EditorialMediaSlot from "@/components/media/EditorialMediaSlot";
import { hasApprovedMedia } from "@/content/media";
import ProcessSteps from "@/components/sections/ProcessSteps";
import SectionHeading from "@/components/sections/SectionHeading";
import ServiceNavigator from "@/components/sections/ServiceNavigator";
import CTABanner from "@/components/ui/CTABanner";
import MedicalDisclaimer from "@/components/ui/MedicalDisclaimer";
import { defaultShareImages } from "@/lib/seo";
import { siteConfig, whatsappLink } from "@/content/site";

export const metadata: Metadata = {
  title: "Facial profundo personalizado",
  description:
    "Facial profundo personalizado en Arecibo con evaluación de piel, preparación clara, cuidado posterior y expectativas responsables.",
  alternates: { canonical: `${siteConfig.url}/estetica-faciales` },
  openGraph: {
    images: defaultShareImages,
    title: "Facial profundo personalizado | Aurum Nova",
    description:
      "Facial profundo personalizado con evaluación de piel, preparación y atención privada en Arecibo.",
    url: `${siteConfig.url}/estetica-faciales`,
    siteName: siteConfig.name,
    locale: siteConfig.ogLocale,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Facial profundo personalizado | Aurum Nova",
    description:
      "Facial profundo personalizado con evaluación de piel y cuidado posterior.",
  },
};

const CTA_MSG =
  "Hola, quiero coordinar una evaluación para Facial Profundo Personalizado en Aurum Nova.";

const trustItems = [
  "Evaluación de piel",
  "Protocolo personalizado",
  "Cuidado posterior",
  "Resultados variables",
];

const steps = [
  {
    title: "Evaluamos tu piel",
    text: "Revisamos sensibilidad, rutina actual, exposición reciente y objetivo estético.",
  },
  {
    title: "Personalizamos el protocolo",
    text: "La limpieza profunda y el cuidado se ajustan a tolerancia, hidratación y prioridad de la piel.",
  },
  {
    title: "Acompañamos la experiencia",
    text: "Explicamos sensaciones esperadas, preparación y cuidado posterior de forma sencilla.",
  },
  {
    title: "Medimos continuidad",
    text: "La frecuencia se conversa según respuesta individual, comodidad y mantenimiento deseado.",
  },
];

const expectations = [
  "Limpieza profunda y preparación según evaluación.",
  "Cuidado de hidratación y cierre orientado a comodidad.",
  "Servicio estético y de bienestar; no sustituye dermatología.",
  "Sin antes/después ni promesas estéticas absolutas.",
];

const aftercare = [
  "Evitar productos irritantes hasta recibir orientación del equipo.",
  "Proteger la piel de exposición solar intensa después del servicio.",
  "Informar sensibilidad o reacción inesperada para recibir próximos pasos.",
];

const faqs = [
  {
    q: "¿Qué facial me conviene?",
    a: "Depende de tu piel, sensibilidad, rutina actual y objetivo. La recomendación se orienta durante la evaluación.",
  },
  {
    q: "¿Trata acné, melasma o rosácea?",
    a: "No se presenta como tratamiento dermatológico. Si existe una condición médica de piel, consulta dermatología.",
  },
  {
    q: "¿Cuánto cuesta el facial profundo?",
    a: "El precio inicial confirmado es desde $65. El protocolo final puede variar según evaluación.",
  },
  {
    q: "¿Cada cuánto se recomienda?",
    a: "La frecuencia depende de respuesta, tolerancia, cuidado en casa y objetivo estético.",
  },
];

export default function EsteticaFacialesPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-[#F8F7F3] px-4 pb-16 pt-28 sm:px-6 lg:px-8 lg:pt-32">
        <div className="aurum-tech-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className={`container-max relative grid items-center gap-12 ${hasApprovedMedia("facial-hero") ? "lg:grid-cols-[1.02fr_0.98fr]" : ""}`}>
          <div className={hasApprovedMedia("facial-hero") ? undefined : "max-w-3xl"}>
            <Link
              href="/servicios"
              className="mb-6 flex w-fit text-xs font-medium text-[#68645D] transition-colors hover:text-[#7A5A12]"
            >
              Servicios / Facial Profundo
            </Link>
            <p className="aurum-eyebrow mb-5">
              Estética clínica responsable
            </p>
            <h1 className="mb-6 font-serif text-5xl font-medium leading-[0.94] tracking-[-0.04em] text-[#151714] sm:text-7xl">
              Facial profundo personalizado, diseñado para tu piel.
            </h1>
            <p className="mb-8 max-w-2xl text-lg leading-relaxed text-[#68645D]">
              Evaluación de piel, limpieza profunda, preparación clara y cuidado
              posterior dentro de una experiencia privada en Arecibo.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href={whatsappLink(CTA_MSG)}
                target="_blank"
                rel="noopener noreferrer"
                data-tracking-source="facial_hero_primary"
                className="aurum-button-primary"
              >
                <MessageCircle className="h-4 w-4" />
                Coordinar evaluación
              </a>
              <a
                href="#proceso"
                className="aurum-button-secondary"
              >
                Conocer el proceso
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-[#68645D]">
              Servicio estético. No sustituye evaluación dermatológica ni
              garantiza resultados.
            </p>
          </div>

          <EditorialMediaSlot
            category="facial-hero"
          />
        </div>
      </section>

      <section className="border-y border-[#E6E0D5] bg-white px-4 py-6 sm:px-6 lg:px-8">
        <div className="container-max grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {trustItems.map((item) => (
            <div key={item} className="flex items-center gap-2 text-sm font-medium text-[#171717]">
              <ShieldCheck className="h-4 w-4 text-[#B99B55]" aria-hidden="true" />
              {item}
            </div>
          ))}
        </div>
      </section>

      <section id="proceso" className="section-padding scroll-mt-24 bg-[#F7F5F0]">
        <div className="container-max">
          <SectionHeading
            eyebrow="Proceso"
            title="Un facial organizado alrededor de evaluación y cuidado."
            subtitle="La estética también merece criterio: entender la piel primero, cuidar la experiencia después."
            className="mb-10"
          />
          <ProcessSteps steps={steps} />
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className={`container-max grid items-center gap-8 ${hasApprovedMedia("facial-secondary") ? "lg:grid-cols-[0.95fr_1.05fr]" : ""}`}>
          <EditorialMediaSlot
            category="facial-secondary"
          />
          <div className={hasApprovedMedia("facial-secondary") ? undefined : "max-w-3xl"}>
            <SectionHeading
              eyebrow="Qué esperar"
              title="Claridad antes, durante y después."
              subtitle="El objetivo es una experiencia cómoda, privada y con expectativas responsables."
              className="mb-6"
            />
            <div className="grid gap-3">
              {expectations.map((item) => (
                <div key={item} className="flex gap-3 rounded-lg border border-[#E6E0D5] bg-[#F7F5F0] p-4 text-sm leading-relaxed text-[#68645D]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B99B55]" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-[#F7F5F0]">
        <div className="container-max grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeading
            eyebrow="Precio y cuidado posterior"
            title="Facial profundo desde $65."
            subtitle="El protocolo final puede variar según tipo de piel, sensibilidad, productos y evaluación."
          />
          <div className="rounded-lg border border-[#E6E0D5] bg-white p-5">
            <h3 className="text-base font-semibold text-[#171717]">
              Orientación posterior
            </h3>
            <ul className="mt-5 grid gap-3">
              {aftercare.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed text-[#68645D]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B99B55]" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-5">
              <MedicalDisclaimer variant="box" />
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-max max-w-3xl">
          <SectionHeading
            eyebrow="Preguntas frecuentes"
            title="Respuestas claras sobre faciales."
            className="mb-8"
          />
          <div className="grid gap-3">
            {faqs.map((item) => (
              <article key={item.q} className="rounded-lg border border-[#E6E0D5] bg-[#F7F5F0] p-5">
                <h3 className="text-sm font-semibold text-[#171717]">{item.q}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#68645D]">{item.a}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ServiceNavigator currentHref="/estetica-faciales" />

      <CTABanner
        title="Coordina tu evaluación estética"
        subtitle="El equipo te orienta sobre disponibilidad, preparación y el próximo paso según tu piel."
        ctaText="Coordinar evaluación"
        ctaMessage={CTA_MSG}
        variant="dark"
        disclaimerText="Servicio estético. No sustituye evaluación dermatológica."
      />
    </>
  );
}
