import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import PageHero from "@/components/sections/PageHero";
import GroupedFAQAccordion from "@/components/sections/GroupedFAQAccordion";
import MedicalDisclaimer from "@/components/ui/MedicalDisclaimer";
import {
  appointmentPolicies,
  depositLabel,
  siteConfig,
  siteUrl,
  whatsappLink,
} from "@/content/site";
import { defaultShareImages } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Preguntas frecuentes",
  description:
    "Respuestas claras sobre evaluación, elegibilidad, optimización metabólica, láser diodo, facial profundo, precios y seguridad en Aurum Nova Wellness Clinic en Arecibo.",

  alternates: { canonical: siteUrl("/preguntas-frecuentes") },
  openGraph: {
    images: defaultShareImages,
    title: "Preguntas frecuentes | Aurum Nova",
    description: "Respuestas claras sobre evaluación, elegibilidad, optimización metabólica, láser diodo, facial profundo, precios y seguridad en Arecibo.",
    url: siteUrl("/preguntas-frecuentes"),
    siteName: siteConfig.name,
    locale: siteConfig.ogLocale,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Preguntas frecuentes | Aurum Nova",
    description: "Respuestas claras sobre evaluación, elegibilidad, servicios activos, precios y seguridad.",
  },
};

export default function PreguntasFrecuentesPage() {
  return (
    <>
      <PageHero
        badge="FAQ"
        title="Preguntas"
        highlight="frecuentes"
        subtitle="Respuestas claras sobre elegibilidad, servicios activos, precios y seguridad. Si tu pregunta no aparece aquí, escríbenos directamente."
        ctaText="Coordinar evaluación"
        ctaMessage="Hola, tengo algunas preguntas sobre los programas de Aurum Nova que no encontré en las FAQ."
      />

      {/* Main FAQ section */}
      <section className="section-padding bg-[#FAF8F4]">
        <div className="container-max">
          <div className="max-w-3xl mx-auto">
            <div className="mb-8 rounded-2xl border border-[#E8E4DA] bg-white p-5 sm:p-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#A8872E]">
                Citas y pagos
              </p>
              <h2 className="mt-2 text-xl font-semibold text-[#1A1A1A]">
                Condiciones que debes conocer antes de pagar
              </h2>
              <div className="mt-5 grid gap-4 text-sm leading-relaxed text-[#6B6B6B]">
                <div>
                  <h3 className="font-semibold text-[#1A1A1A]">
                    ¿Hay depósito para separar cita?
                  </h3>
                  <p className="mt-1">
                    {depositLabel}. {appointmentPolicies.reservation}{" "}
                    {appointmentPolicies.depositApplication}
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-[#1A1A1A]">
                    ¿Cómo se manejan cambios, cancelaciones o reembolsos?
                  </h3>
                  <p className="mt-1">{appointmentPolicies.writtenTerms}</p>
                </div>
                <div>
                  <h3 className="font-semibold text-[#1A1A1A]">
                    ¿Qué ocurre si llego tarde?
                  </h3>
                  <p className="mt-1">{appointmentPolicies.lateArrival}</p>
                </div>
                <div>
                  <h3 className="font-semibold text-[#1A1A1A]">
                    ¿Qué debo confirmar antes de comprar un paquete?
                  </h3>
                  <p className="mt-1">{appointmentPolicies.packageTerms}</p>
                </div>
              </div>
            </div>
            <GroupedFAQAccordion />
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="container-max max-w-2xl">
          <MedicalDisclaimer variant="box" />
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-[#1A1A1A]">
        <div className="container-max max-w-2xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl font-semibold text-white mb-3">
            ¿No encontraste tu respuesta?
          </h2>
          <p className="text-sm text-[#9A9A9A] leading-relaxed mb-8">
            Escríbenos por WhatsApp y el equipo responde tu pregunta directamente. También puedes
            revisar nuestras páginas de seguridad y nuestro enfoque.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href={whatsappLink("Hola, tengo una pregunta sobre los programas de Aurum Nova que no encontré en las preguntas frecuentes.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#C9A84C] hover:bg-[#A8872E] text-[#1A1A1A] font-semibold px-7 py-3.5 rounded-full text-sm transition-all duration-200"
            >
              <MessageCircle className="w-4 h-4" />
            Coordinar evaluación
            </a>
            <Link
              href="/seguridad-elegibilidad"
              className="inline-flex items-center justify-center gap-2 border border-[#3D3D3D] hover:border-[#C9A84C]/40 text-white hover:text-[#C9A84C] font-semibold px-7 py-3.5 rounded-full text-sm transition-all duration-200"
            >
              Seguridad y elegibilidad
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
