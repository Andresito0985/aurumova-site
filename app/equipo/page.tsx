import type { Metadata } from "next";
import CTABanner from "@/components/ui/CTABanner";
import GoogleMapsLocationCard from "@/components/ui/GoogleMapsLocationCard";
import TeamSection from "@/components/sections/TeamSection";
import MedicalDisclaimer from "@/components/ui/MedicalDisclaimer";
import PageHero from "@/components/sections/PageHero";
import { defaultShareImages } from "@/lib/seo";
import { clinicalTransparency, siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Equipo profesional",
  description:
    "Conoce la filosofía de atención del equipo de Aurum Nova Wellness Clinic en Arecibo: evaluación, comunicación clara, seguridad y seguimiento.",
  alternates: { canonical: `${siteConfig.url}/equipo` },
  openGraph: {
    images: defaultShareImages,
    title: "Equipo profesional | Aurum Nova",
    description:
      "Filosofía de atención del equipo de Aurum Nova: evaluación, comunicación clara, seguridad y seguimiento.",
    url: `${siteConfig.url}/equipo`,
    siteName: siteConfig.name,
    locale: siteConfig.ogLocale,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Equipo profesional | Aurum Nova",
    description:
      "Filosofía de atención del equipo de Aurum Nova: evaluación, comunicación clara, seguridad y seguimiento.",
  },
};

export default function EquipoPage() {
  return (
    <>
      <PageHero
        badge="Equipo"
        title="Equipo profesional"
        highlight="y acompañamiento"
        subtitle="Andrés E. Alcántara Hirsch, PA-C, y Jenisha “Liz” Cabán, RN, BSN, sostienen una experiencia centrada en evaluación, claridad, seguridad y seguimiento."
        ctaText="Coordinar evaluación"
        ctaMessage="Hola, quiero coordinar una evaluación en Aurum Nova Wellness Clinic."
        secondaryCtaText="Conocer nuestro enfoque"
        secondaryCtaHref="/nuestro-enfoque"
      />

      <TeamSection />

      <section className="border-y border-[#E6E0D5] bg-white px-4 py-14 sm:px-6 md:py-16 lg:px-8">
        <div className="container-max">
          <div className="max-w-3xl">
            <span className="mb-3 inline-block text-xs font-semibold uppercase text-[#7A5A12]">
              Transparencia clínica
            </span>
            <h2 className="text-3xl font-semibold leading-tight text-[#171717] sm:text-4xl">
              Credenciales claras. Alcances responsables.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#68645D]">
              La confianza comienza por explicar quién integra el equipo, bajo qué
              credencial trabaja y cómo se coordinan los componentes que requieren
              autorización profesional.
            </p>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {Object.values(clinicalTransparency).map((statement) => (
              <p
                key={statement}
                className="rounded-lg border border-[#E6E0D5] bg-[#F7F5F0] p-5 text-sm leading-relaxed text-[#3D3D3D]"
              >
                {statement}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-max grid gap-8 lg:grid-cols-[1fr_0.9fr]">
          <div>
            <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-widest text-[#C9A84C]">
              Ubicación
            </span>
            <h2 className="mb-4 text-3xl font-semibold leading-tight text-[#1A1A1A] sm:text-4xl">
              Una ubicación privada en Arecibo
            </h2>
            <p className="text-sm leading-relaxed text-[#6B6B6B]">
              Aurum Nova atiende exclusivamente mediante cita previa en Infinity
              Health Shared Spaces, 16 Calle Ana Lens Susoni, Arecibo. Como
              referencia visual para llegar, está en la misma calle del
              restaurante Black Mamba.
            </p>
            <div className="mt-5 grid gap-1 text-sm leading-relaxed text-[#1A1A1A]">
              {siteConfig.displayHours.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </div>
            <div className="mt-8">
              <MedicalDisclaimer variant="box" />
            </div>
          </div>
          <GoogleMapsLocationCard />
        </div>
      </section>

      <CTABanner
        title="Coordina tu evaluación"
        subtitle="El equipo te orienta sobre disponibilidad y próximos pasos."
        ctaText="Coordinar evaluación"
        ctaMessage="Hola, quiero coordinar una evaluación en Aurum Nova Wellness Clinic."
        variant="dark"
      />
    </>
  );
}
