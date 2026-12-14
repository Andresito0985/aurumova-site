import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MessageCircle } from "lucide-react";
import CTABanner from "@/components/ui/CTABanner";
import { getServicePriceLine, siteConfig, whatsappLink } from "@/content/site";
import EditorialMediaSlot from "@/components/media/EditorialMediaSlot";
import { defaultShareImages } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Servicios",
  description:
    "Servicios activos de Aurum Nova Wellness Clinic: Optimización Metabólica, Láser Diodo y Facial Profundo Personalizado en Arecibo.",
  alternates: { canonical: `${siteConfig.url}/servicios` },
  openGraph: {
    images: defaultShareImages,
    title: "Servicios | Aurum Nova",
    description:
      "Tres servicios activos con evaluación profesional, claridad y seguimiento organizado en Arecibo.",
    url: `${siteConfig.url}/servicios`,
    siteName: siteConfig.name,
    locale: siteConfig.ogLocale,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Servicios | Aurum Nova",
    description:
      "Optimización Metabólica, Láser Diodo y Facial Profundo Personalizado.",
  },
};

const serviceDetails = [
  {
    title: "Programa de Optimización Metabólica",
    href: "/programa-metabolico",
    copy: "Evaluación profesional, orientación individual y seguimiento organizado para trabajar objetivos metabólicos con expectativas responsables.",
    bullets: ["Programa mensual", "Medición y acompañamiento", "Sin promesas de resultado"],
    visual: "method",
  },
  {
    title: "Láser Diodo",
    href: "/laser-diodo",
    copy: "Reducción progresiva de vello por zona con preparación, cuidado posterior y evaluación de piel/vello.",
    bullets: ["Rostro y cuerpo", "Planes por zona", "Resultados variables"],
    visual: "laser",
  },
  {
    title: "Facial Profundo Personalizado",
    href: "/estetica-faciales",
    copy: "Limpieza profunda, preparación e hidratación con protocolo adaptado al tipo de piel y sensibilidad.",
    bullets: ["Evaluación de piel", "Cuidado posterior", "Servicio estético"],
    visual: "facial",
  },
] as const;

function ServiceVisual({ type }: { type: (typeof serviceDetails)[number]["visual"] }) {
  if (type === "laser") {
    return (
      <EditorialMediaSlot
        category="services-laser"
      />
    );
  }

  if (type === "facial") {
    return (
      <EditorialMediaSlot
        category="services-facial"
      />
    );
  }

  return (
    <EditorialMediaSlot
      category="services-metabolic"
    />
  );
}

export default function ServiciosPage() {
  const pricingByHref = new Map<string, string>(
    siteConfig.activeServices.map((service) => [
      service.href,
      getServicePriceLine(service),
    ]),
  );

  return (
    <>
      <section className="relative overflow-hidden bg-[#F8F7F3] px-4 pb-16 pt-28 sm:px-6 lg:px-8 lg:pt-32">
        <div className="aurum-tech-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="container-max relative max-w-5xl">
          <p className="aurum-eyebrow mb-5">
            Servicios activos
          </p>
          <h1 className="mb-6 font-serif text-5xl font-medium leading-[0.94] tracking-[-0.04em] text-[#151714] sm:text-7xl lg:text-[5.25rem]">
            Tres rutas, un mismo proceso de evaluación y seguimiento.
          </h1>
          <p className="max-w-2xl text-lg leading-relaxed text-[#68645D]">
            Aurum Nova organiza sus servicios alrededor de claridad,
            elegibilidad, atención profesional y expectativas responsables.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={whatsappLink("Hola, quiero coordinar una evaluación en Aurum Nova Wellness Clinic.")}
              target="_blank"
              rel="noopener noreferrer"
              data-tracking-source="services_hero_primary"
              className="aurum-button-primary"
            >
              <MessageCircle className="h-4 w-4" />
              Coordinar evaluación
            </a>
            <Link
              href="/nuestro-enfoque"
              className="aurum-button-secondary"
            >
              Conocer nuestro enfoque
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-max grid gap-5 lg:grid-cols-12">
          {serviceDetails.map((service) => (
            <article
              key={service.href}
              className="aurum-card-hover aurum-surface flex h-full flex-col rounded-3xl p-4 lg:col-span-4"
            >
              <ServiceVisual type={service.visual} />
              <div className="flex flex-1 flex-col pt-5">
                <p className="text-xs font-semibold uppercase text-[#7A5A12]">
                  {pricingByHref.get(service.href)}
                </p>
                <h2 className="mt-2 text-xl font-semibold leading-tight text-[#171717]">
                  {service.title}
                </h2>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-[#68645D]">
                  {service.copy}
                </p>
                <ul className="mt-5 grid gap-2">
                  {service.bullets.map((item) => (
                    <li key={item} className="flex gap-2 text-sm text-[#171717]">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B99B55]" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link
                  href={service.href}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#7A5A12] hover:text-[#171717]"
                >
                  Ver servicio y precios
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CTABanner
        title="¿Cuál es el mejor punto de partida?"
        subtitle="La evaluación ayuda a ordenar prioridades y confirmar si un servicio puede aplicar a tu caso."
        ctaText="Coordinar evaluación"
        ctaMessage="Hola, quiero coordinar una evaluación en Aurum Nova Wellness Clinic."
        variant="dark"
      />
    </>
  );
}
