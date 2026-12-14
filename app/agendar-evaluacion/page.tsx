import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/sections/PageHero";
import GeneralLeadForm from "@/components/forms/GeneralLeadForm";
import { CheckCircle2, Clock, ClipboardList, MapPin, MessageCircle, Phone } from "lucide-react";
import {
  appointmentPolicies,
  callLink,
  depositLabel,
  siteConfig,
  siteUrl,
  whatsappLink,
} from "@/content/site";
import { defaultShareImages } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Coordinar evaluación",
  description:
    "Coordina tu evaluación en Aurum Nova Wellness Clinic, Arecibo. El primer paso para revisar servicios, disponibilidad y próximos pasos.",

  alternates: { canonical: siteUrl("/agendar-evaluacion") },
  openGraph: {
    images: defaultShareImages,
    title: "Coordinar evaluación | Aurum Nova",
    description: "Coordina tu evaluación en Aurum Nova Wellness Clinic, Arecibo.",
    url: siteUrl("/agendar-evaluacion"),
    siteName: siteConfig.name,
    locale: siteConfig.ogLocale,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Coordinar evaluación | Aurum Nova",
    description: "Coordina tu evaluación en Aurum Nova Wellness Clinic, Arecibo.",
  },
};

const steps = [
  {
    icon: MessageCircle,
    title: "Contáctanos por WhatsApp",
    description: "Completa el formulario o escríbenos directamente. Responderemos para confirmar disponibilidad.",
  },
  {
    icon: Clock,
    title: "Coordinamos tu cita",
    description: "Te compartimos disponibilidad y confirmamos la fecha y hora de tu evaluación.",
  },
  {
    icon: ClipboardList,
    title: "Evaluación profesional",
    description: "Revisamos el servicio de interés, tus objetivos y los criterios de seguridad aplicables.",
  },
  {
    icon: CheckCircle2,
    title: "Próximos pasos claros",
    description: "Si el servicio puede aplicar a tu caso, el equipo te orienta sobre proceso, precio y continuidad.",
  },
];

export default function AgendarEvaluacionPage() {
  return (
    <>
      <PageHero
        badge="Coordinar evaluación"
        title="Tu evaluación"
        highlight="comienza con claridad"
        subtitle="El primer paso es coordinar una evaluación profesional. Primero revisamos qué servicio te interesa, disponibilidad y próximos pasos responsables."
        ctaText="Comenzar coordinación"
        ctaMessage="Hola, quiero coordinar una evaluación en Aurum Nova Wellness Clinic. ¿Cuál es la disponibilidad?"
        ctaHref="#formulario-contacto"
        secondaryCtaText="Comparar servicios"
        secondaryCtaHref="/servicios"
        disclaimer="La evaluación es el primer paso, no el compromiso final. Puedes decidir después de conocer tus opciones."
      />

      <section className="bg-[#FAF8F4] px-4 py-12 sm:px-6 md:py-16 lg:px-8">
        <div className="container-max grid gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:items-start">
          <div>
            <p className="aurum-eyebrow mb-3">Contacto directo</p>
            <h2 className="font-serif text-3xl font-medium leading-tight tracking-[-0.025em] text-[#151714] sm:text-4xl">
              Elige cómo coordinar.
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#68645D]">
              Usa el formulario para preparar un mensaje ordenado o comunícate
              directamente para consultar disponibilidad.
            </p>
            <div className="mt-6 grid gap-2 text-sm leading-relaxed text-[#68645D]">
              <p><span className="font-semibold text-[#171717]">Contacto:</span> {siteConfig.callDisplay}</p>
              <p><span className="font-semibold text-[#171717]">Ubicación:</span> {siteConfig.addressShort}</p>
              <p><span className="font-semibold text-[#171717]">Horario:</span> {siteConfig.displayHours.join(" ")}</p>
            </div>
          </div>

          <div className="rounded-3xl border border-[#E8E4DA] bg-white p-5 shadow-sm sm:p-6">
            <div className="grid gap-3 sm:grid-cols-3">
              <a
                href={whatsappLink("Hola, quiero coordinar una evaluación en Aurum Nova Wellness Clinic. ¿Cuál es la disponibilidad?")}
                target="_blank"
                rel="noopener noreferrer"
                data-tracking-source="agenda_direct_whatsapp"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#C9A84C] px-5 py-3 text-sm font-semibold text-[#1A1A1A] transition-colors hover:bg-[#A8872E]"
              >
                <MessageCircle className="h-4 w-4" />
                Coordinar evaluación
              </a>
              <a
                href={callLink()}
                data-tracking-source="agenda_direct_call"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#E8E4DA] px-5 py-3 text-sm font-semibold text-[#1A1A1A] transition-colors hover:border-[#C9A84C] hover:text-[#A8872E]"
              >
                <Phone className="h-4 w-4" />
                Llamar
              </a>
              <a
                href={siteConfig.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-tracking-source="agenda_direct_location"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#E8E4DA] px-5 py-3 text-sm font-semibold text-[#1A1A1A] transition-colors hover:border-[#C9A84C] hover:text-[#A8872E]"
              >
                <MapPin className="h-4 w-4" />
                Ver ubicación
              </a>
            </div>
            <div className="mt-5 border-t border-[#E8E4DA] pt-5">
              <p className="rounded-lg border border-[#E8E4DA] bg-[#FAF8F4] px-3 py-2 text-sm font-semibold text-[#1A1A1A]">
                {depositLabel}
              </p>
              <div className="mt-3 grid gap-2 text-xs leading-relaxed text-[#6B6B6B]">
                <p>{appointmentPolicies.depositApplication}</p>
                <p>{appointmentPolicies.changes}</p>
              </div>
              <Link
                href="/preguntas-frecuentes"
                className="mt-3 inline-flex text-xs font-semibold text-[#7A5A12] hover:text-[#171717]"
              >
                Ver políticas de citas y pagos
              </Link>
              <p className="mb-3 mt-5 text-xs font-semibold uppercase text-[#A8872E]">
                Servicios activos
              </p>
              <div className="grid gap-2 sm:grid-cols-3">
                {siteConfig.activeServices.map((service) => (
                  <Link
                    key={service.href}
                    href={service.href}
                    className="rounded-lg border border-[#E8E4DA] bg-[#FAF8F4] px-3 py-2"
                  >
                    <p className="text-sm font-semibold text-[#1A1A1A]">
                      {service.shortLabel}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#6B6B6B]">
                      {service.price} · {service.priceNote}
                    </p>
                  </Link>
                ))}
              </div>
              <p className="mt-4 text-xs leading-relaxed text-[#9A9A9A]">
                Para proteger tu privacidad, usa el primer mensaje solo para
                indicar el servicio de interés y disponibilidad. Evita enviar
                diagnósticos, medicamentos, laboratorios o información clínica
                sensible por WhatsApp.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-max">
          <h2 className="mb-8 text-center font-serif text-3xl font-medium text-[#1A1A1A] sm:text-4xl">
            ¿Qué esperar del proceso?
          </h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.title}
                  className="rounded-2xl border border-[#E8E4DA] bg-[#FAF8F4] p-5"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#C9A84C]/10 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-[#C9A84C]" />
                    </div>
                    <span className="text-xs font-semibold text-[#A8872E]">0{i + 1}</span>
                  </div>
                  <div className="pt-4">
                    <p className="mb-1 text-sm font-semibold text-[#1A1A1A]">{step.title}</p>
                    <p className="text-sm text-[#6B6B6B] leading-relaxed">{step.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <GeneralLeadForm
        heading="Coordina tu evaluación"
        subheading="Comparte datos básicos de contacto. Se abrirá WhatsApp con un mensaje general y editable; no incluyas información clínica sensible en el primer mensaje."
      />
    </>
  );
}
