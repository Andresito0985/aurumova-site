import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MessageCircle, ShieldCheck } from "lucide-react";
import CTABanner from "@/components/ui/CTABanner";
import EditorialMediaSlot from "@/components/media/EditorialMediaSlot";
import { hasApprovedMedia } from "@/content/media";
import SectionHeading from "@/components/sections/SectionHeading";
import ProcessSteps from "@/components/sections/ProcessSteps";
import ServiceNavigator from "@/components/sections/ServiceNavigator";
import {
  appointmentPolicies,
  depositLabel,
  formatCurrency,
  laserSingleSessions,
  laserSixSessionPackages,
  siteConfig,
  whatsappLink,
} from "@/content/site";
import { defaultShareImages } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Láser Diodo en Arecibo",
  description:
    "Láser diodo en Arecibo para reducción progresiva de vello por zona, con evaluación individual, preparación y expectativas responsables.",
  keywords: [
    "láser diodo",
    "depilación láser",
    "láser diodo Puerto Rico",
    "láser Arecibo",
    "reducción progresiva de vello",
    "axilas láser",
  ],
  alternates: { canonical: `${siteConfig.url}/laser-diodo` },
  openGraph: {
    images: defaultShareImages,
    title: "Láser Diodo en Arecibo | Aurum Nova",
    description:
      "Reducción progresiva de vello por zona, con evaluación individual y expectativas responsables.",
    url: `${siteConfig.url}/laser-diodo`,
    siteName: siteConfig.name,
    locale: siteConfig.ogLocale,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Láser Diodo en Arecibo | Aurum Nova",
    description: "Reducción progresiva de vello por zona, con evaluación individual.",
  },
};

const CTA_MSG =
  "Hola, quiero coordinar una evaluación para Láser Diodo en Aurum Nova.";

const trustItems = [
  "Evaluación por zona",
  "Reducción progresiva",
  "Preparación y cuidado posterior",
  "Resultados variables",
];

const steps = [
  {
    title: "Evaluamos piel y vello",
    text: "Revisamos zona, sensibilidad, exposición solar reciente y características del vello.",
  },
  {
    title: "Personalizamos parámetros",
    text: "La ruta se orienta según fototipo, densidad, tolerancia y objetivo de la persona.",
  },
  {
    title: "Acompañamos cada sesión",
    text: "El equipo explica preparación, sensaciones esperadas y cuidado posterior.",
  },
  {
    title: "Medimos continuidad",
    text: "La reducción es progresiva y puede requerir mantenimiento según respuesta individual.",
  },
];

const prepCare = [
  {
    title: "Antes de la sesión",
    items: [
      "Evitar bronceado o quemadura solar reciente.",
      "Informar medicamentos fotosensibilizantes o irritación activa.",
      "Llegar con la zona preparada según orientación del equipo.",
    ],
  },
  {
    title: "Después de la sesión",
    items: [
      "Seguir el cuidado posterior indicado para tu piel.",
      "Evitar exposición solar intensa en la zona tratada.",
      "Reportar cualquier reacción inesperada al equipo.",
    ],
  },
];

const faqs = [
  {
    q: "¿Cuántas sesiones necesito?",
    a: "Depende de zona, piel, color y grosor del vello, sensibilidad y respuesta individual. Se orienta durante la evaluación.",
  },
  {
    q: "¿Los resultados son permanentes?",
    a: "No se garantiza eliminación permanente. El objetivo es reducción progresiva y algunas zonas pueden requerir mantenimiento.",
  },
  {
    q: "¿Duele?",
    a: "La sensación varía por zona y sensibilidad. El equipo explica qué esperar y cómo cuidar la piel.",
  },
  {
    q: "¿Puedo hacerme láser si estoy bronceado?",
    a: "La exposición solar reciente puede requerir posponer. Informa al equipo antes de coordinar la sesión.",
  },
  {
    q: "¿Cómo empiezo?",
    a: "Coordina una evaluación por WhatsApp o desde la página de evaluación. Evita enviar información clínica sensible en el primer mensaje.",
  },
];

function SingleSessionRows() {
  return (
    <ul role="list" className="divide-y divide-[#E6E0D5]">
      {laserSingleSessions.map((item) => (
        <li
          key={item.zone}
          className="flex items-center justify-between gap-4 py-2 text-sm"
          data-laser-single-zone={item.zone}
        >
          <span className="font-medium text-[#171717]">{item.zone}</span>
          <span className="shrink-0 font-semibold tabular-nums text-[#7A5A12]">
            {formatCurrency(item.price)}
          </span>
        </li>
      ))}
    </ul>
  );
}

function SixSessionPackageRows() {
  return (
    <ul role="list" className="divide-y divide-[#E6E0D5]">
      {laserSixSessionPackages.map((item) => (
        <li
          key={item.zone}
          className="grid gap-2 py-2 text-sm sm:grid-cols-[1fr_auto]"
          data-laser-package-zone={item.zone}
        >
          <span className="font-medium text-[#171717]">{item.zone}</span>
          <dl className="grid grid-cols-3 gap-3 text-right">
            <div>
              <dt className="text-[10px] font-semibold uppercase text-[#68645D]">
                Regular
              </dt>
              <dd className="font-semibold tabular-nums text-[#171717]">
                {formatCurrency(item.regularPrice)}
              </dd>
            </div>
            <div>
              <dt className="text-[10px] font-semibold uppercase text-[#68645D]">
                Paquete
              </dt>
              <dd className="font-semibold tabular-nums text-[#7A5A12]">
                {formatCurrency(item.packagePrice)}
              </dd>
            </div>
            <div>
              <dt className="text-[10px] font-semibold uppercase text-[#68645D]">
                Ahorro
              </dt>
              <dd className="font-semibold tabular-nums text-[#171717]">
                {formatCurrency(item.savings)}
              </dd>
            </div>
          </dl>
        </li>
      ))}
    </ul>
  );
}

export default function LaserDiodoPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-[#F8F7F3] px-4 pb-20 pt-32 sm:px-6 lg:px-8 lg:pt-36">
        <div className="aurum-tech-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className={`container-max relative grid items-center gap-12 ${hasApprovedMedia("laser-hero") ? "lg:grid-cols-[1.02fr_0.98fr]" : ""}`}>
          <div className={hasApprovedMedia("laser-hero") ? undefined : "max-w-3xl"}>
            <Link
              href="/servicios"
              className="mb-6 flex w-fit text-xs font-medium text-[#68645D] transition-colors hover:text-[#7A5A12]"
            >
              Servicios / Láser Diodo
            </Link>
            <p className="aurum-eyebrow mb-5">
              Tecnología con acompañamiento
            </p>
            <h1 className="mb-6 font-serif text-5xl font-medium leading-[0.94] tracking-[-0.04em] text-[#151714] sm:text-7xl">
              Reducción progresiva de vello con tecnología diodo.
            </h1>
            <p className="mb-8 max-w-2xl text-lg leading-relaxed text-[#68645D]">
              Una ruta por zona que empieza con evaluación de piel y vello,
              preparación clara, seguimiento y expectativas responsables.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href={whatsappLink(CTA_MSG)}
                target="_blank"
                rel="noopener noreferrer"
                className="aurum-button-primary"
              >
                <MessageCircle className="h-4 w-4" />
                Coordinar evaluación
              </a>
              <a
                href="#zonas-precios"
                className="aurum-button-secondary"
              >
                Ver zonas y precios
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <EditorialMediaSlot
            category="laser-hero"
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

      <section className="bg-[#F7F5F0] px-4 py-14 sm:px-6 md:py-16 lg:px-8">
        <div className="container-max">
          <SectionHeading
            eyebrow="Proceso"
            title="Cuatro pasos para una experiencia láser responsable."
            subtitle="El láser no empieza con una máquina; empieza con entender la piel, la zona y la expectativa."
            className="mb-10"
          />
          <ProcessSteps steps={steps} />
        </div>
      </section>

      <section id="zonas-precios" className="scroll-mt-24 bg-white px-4 py-12 sm:px-6 md:py-16 lg:px-8">
        <div className="container-max">
          <SectionHeading
            eyebrow="Zonas y precios"
            title="Precios oficiales por zona."
            subtitle="La frecuencia y el plan se orientan durante la evaluación según zona, densidad del vello, piel y respuesta individual."
            className="mb-8"
          />
          <div className="grid gap-4 lg:grid-cols-2">
            <article className="rounded-lg border border-[#E6E0D5] bg-[#F7F5F0] p-4">
              <div className="mb-3 flex items-end justify-between gap-4">
                <div>
                  <h2 className="text-lg font-semibold text-[#171717]">
                    Sesiones individuales
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-[#68645D]">
                    Precio por una sesión de la zona indicada.
                  </p>
                </div>
                <span className="text-xs font-semibold uppercase text-[#7A5A12]">
                  Por zona
                </span>
              </div>
              <SingleSessionRows />
            </article>

            <article className="rounded-lg border border-[#E6E0D5] bg-white p-4">
              <div className="mb-3">
                <h2 className="text-lg font-semibold text-[#171717]">
                  Paquetes de seis sesiones
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[#68645D]">
                  Cada paquete corresponde a seis sesiones de la misma zona.
                </p>
              </div>
              <SixSessionPackageRows />
            </article>
          </div>
          <div className="mt-4 rounded-lg border border-[#E6E0D5] bg-[#F7F5F0] p-4">
            <p className="text-sm font-semibold text-[#171717]">
              {depositLabel}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-[#68645D]">
              La evaluación ayuda a orientar frecuencia, continuidad y el plan
              conveniente para cada zona. Los resultados pueden variar.
            </p>
            <p className="mt-2 text-xs leading-relaxed text-[#68645D]">
              {appointmentPolicies.packageTerms}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-[#68645D]">
              {appointmentPolicies.depositApplication}{" "}
              {appointmentPolicies.writtenTerms}
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-[#F7F5F0]">
        <div className={`container-max grid items-center gap-8 ${hasApprovedMedia("laser-secondary") ? "lg:grid-cols-[1.05fr_0.95fr]" : ""}`}>
          <EditorialMediaSlot
            category="laser-secondary"
          />
          <div className={hasApprovedMedia("laser-secondary") ? undefined : "max-w-3xl"}>
            <SectionHeading
              eyebrow="Preparación y cuidado"
              title="Qué debe saber la persona antes y después."
              subtitle="La preparación reduce fricción, y el cuidado posterior protege la experiencia."
              className="mb-6"
            />
            <div className="grid gap-4">
              {prepCare.map((block) => (
                <article key={block.title} className="rounded-lg border border-[#E6E0D5] bg-white p-5">
                  <h3 className="text-base font-semibold text-[#171717]">{block.title}</h3>
                  <ul className="mt-4 grid gap-2">
                    {block.items.map((item) => (
                      <li key={item} className="flex gap-2 text-sm leading-relaxed text-[#68645D]">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B99B55]" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-14 sm:px-6 md:py-16 lg:px-8">
        <div className="container-max max-w-3xl">
          <SectionHeading
            eyebrow="Preguntas frecuentes"
            title="Respuestas claras sobre láser diodo."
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

      <ServiceNavigator currentHref="/laser-diodo" />

      <CTABanner
        title="Comienza con una evaluación por zona"
        subtitle="El equipo te orienta sobre disponibilidad, preparación y el plan recomendado según tu caso."
        ctaText="Coordinar evaluación"
        ctaMessage={CTA_MSG}
        variant="dark"
        disclaimerText="La reducción del vello es progresiva. No se garantiza eliminación permanente."
      />
    </>
  );
}
