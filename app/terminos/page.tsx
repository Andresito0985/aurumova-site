import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import {
  appointmentPolicies,
  depositLabel,
  siteConfig,
  siteUrl,
} from "@/content/site";
import { defaultShareImages } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Términos de uso",
  description: "Términos y condiciones de uso del sitio web de Aurum Nova Wellness Clinic.",
  alternates: { canonical: siteUrl("/terminos") },
  openGraph: {
    images: defaultShareImages,
    title: "Términos de uso | Aurum Nova",
    description: "Términos y condiciones de uso del sitio web de Aurum Nova Wellness Clinic.",
    url: siteUrl("/terminos"),
    siteName: siteConfig.name,
    locale: siteConfig.ogLocale,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Términos de uso | Aurum Nova",
    description: "Términos y condiciones de uso del sitio web de Aurum Nova Wellness Clinic.",
  },
  robots: { index: false, follow: false },
};

export default function TerminosPage() {
  return (
    <div className="min-h-screen bg-[#FAF8F4] pt-24 pb-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-[#C9A84C] hover:text-[#A8872E] font-medium mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Volver al inicio
        </Link>

        <h1 className="text-3xl font-semibold text-[#1A1A1A] mb-2">Términos de Uso</h1>
        <p className="text-sm text-[#9A9A9A] mb-8">
          Última actualización: {siteConfig.legalLastUpdated}
        </p>

        <div className="bg-white border border-[#E8E4DA] rounded-2xl p-8 text-[#3D3D3D] space-y-6">
          <section>
            <h2 className="text-lg font-semibold text-[#1A1A1A] mb-3">1. Uso del sitio web</h2>
            <p className="text-sm leading-relaxed">
              Este sitio web es de carácter informativo y educativo. La información aquí
              presentada no constituye consejo médico, diagnóstico ni prescripción. Aurum
              Nova Wellness Clinic se reserva el derecho de modificar el contenido en cualquier
              momento.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#1A1A1A] mb-3">
              2. Evaluación y alcance profesional
            </h2>
            <p className="text-sm leading-relaxed">
              Todos los servicios requieren evaluación individual. No todos los pacientes
              son candidatos. Los resultados individuales varían. Este sitio no ofrece
              diagnósticos médicos ni prescripciones. Cada integrante trabaja dentro del
              alcance de su credencial profesional vigente. Cualquier componente que
              requiera orden, prescripción o manejo médico depende de la evaluación y
              autorización profesional correspondientes.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#1A1A1A] mb-3">
              3. Citas y depósito
            </h2>
            <p className="text-sm leading-relaxed">
              {depositLabel}. {appointmentPolicies.reservation}{" "}
              {appointmentPolicies.depositApplication}{" "}
              {appointmentPolicies.changes}{" "}
              {appointmentPolicies.lateCancellation}{" "}
              {appointmentPolicies.lateArrival}
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#1A1A1A] mb-3">
              4. Paquetes de Láser Diodo
            </h2>
            <p className="text-sm leading-relaxed">
              Los paquetes publicados corresponden a seis sesiones de la misma zona.
              El precio regular representa seis sesiones individuales al precio vigente
              y el ahorro se calcula frente a ese total. La frecuencia se orienta según
              evaluación y respuesta individual. {appointmentPolicies.packageTerms}
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#1A1A1A] mb-3">
              5. Precios y disponibilidad
            </h2>
            <p className="text-sm leading-relaxed">
              Los precios publicados corresponden a la información vigente del sitio.
              La disponibilidad, candidatura, secuencia, frecuencia y precio final se
              confirman antes de prestar el servicio. Aurum Nova puede actualizar
              precios futuros sin alterar una compra ya confirmada bajo términos
              previamente aceptados.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#1A1A1A] mb-3">
              6. Privacidad en el primer contacto
            </h2>
            <p className="text-sm leading-relaxed">
              WhatsApp y los formularios iniciales se utilizan para coordinación
              general. No envíes diagnósticos, resultados de laboratorio, fotografías
              íntimas ni otra información clínica sensible en el primer mensaje.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#1A1A1A] mb-3">
              7. Limitación de responsabilidad
            </h2>
            <p className="text-sm leading-relaxed">
              Aurum Nova Wellness Clinic no garantiza resultados específicos de ningún servicio.
              Los resultados dependen de factores individuales incluyendo historial, adherencia,
              expectativas y respuesta individual.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#1A1A1A] mb-3">
              8. Documentos específicos
            </h2>
            <p className="text-sm leading-relaxed">
              Estos términos generales no sustituyen consentimientos informados,
              políticas de cita ni condiciones específicas comunicadas y aceptadas
              antes de un servicio o paquete.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#1A1A1A] mb-3">9. Contacto</h2>
            <p className="text-sm leading-relaxed">
              Para preguntas sobre estos términos, contáctenos en:{" "}
              <a href={`mailto:${siteConfig.email}`} className="text-[#C9A84C] hover:underline">
                {siteConfig.email}
              </a>
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
