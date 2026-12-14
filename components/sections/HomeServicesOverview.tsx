import Link from "next/link";
import { Activity, ArrowRight, Sparkles, Zap, type LucideIcon } from "lucide-react";
import EditorialMediaSlot from "@/components/media/EditorialMediaSlot";
import { siteConfig } from "@/content/site";

type ServiceCard = {
  icon: LucideIcon;
  eyebrow: string;
  title: string;
  benefit: string;
  copy: string;
  href: string;
  visual: "metabolic" | "laser" | "facial";
};

const services: ServiceCard[] = [
  {
    icon: Activity,
    eyebrow: "Programa mensual",
    title: "Optimización Metabólica",
    benefit: "Estructura para ordenar objetivos metabólicos con seguimiento.",
    copy: "El proceso parte de evaluación profesional, orientación individual y medición responsable de progreso.",
    href: "/programa-metabolico",
    visual: "metabolic",
  },
  {
    icon: Zap,
    eyebrow: "Tecnología",
    title: "Láser Diodo",
    benefit: "Reducción progresiva de vello con evaluación por zona.",
    copy: "Trabajamos rostro y cuerpo con preparación, cuidado posterior y expectativas realistas.",
    href: "/laser-diodo",
    visual: "laser",
  },
  {
    icon: Sparkles,
    eyebrow: "Estética",
    title: "Facial Profundo Personalizado",
    benefit: "Limpieza profunda y cuidado facial según tipo de piel.",
    copy: "El protocolo se adapta a sensibilidad, objetivo estético y cuidado posterior recomendado.",
    href: "/estetica-faciales",
    visual: "facial",
  },
];

function EditorialVisual({ kind }: { kind: ServiceCard["visual"] }) {
  if (kind === "laser") {
    return (
      <EditorialMediaSlot
        category="home-laser"
      />
    );
  }

  if (kind === "facial") {
    return (
      <EditorialMediaSlot
        category="home-facial"
      />
    );
  }

  return (
    <EditorialMediaSlot
      category="home-metabolic"
    />
  );
}

export default function HomeServicesOverview() {
  const pricingByHref = new Map<string, string>(
    siteConfig.activeServices.map((service) => [
      service.href,
      service.price,
    ]),
  );

  return (
    <section id="servicios" className="scroll-mt-24 bg-[#F8F7F3] px-4 py-16 sm:px-6 md:py-20 lg:px-8">
      <div className="container-max">
        <div className="mb-10 max-w-2xl">
          <span className="aurum-eyebrow mb-4">
            Servicios
          </span>
          <h2 className="mb-5 font-serif text-4xl font-medium leading-[1.02] tracking-[-0.03em] text-[#151714] sm:text-5xl lg:text-6xl">
            Tres servicios activos, un mismo estándar de seguimiento.
          </h2>
          <p className="text-base leading-relaxed text-[#68645D] sm:text-lg">
            Cada ruta empieza con evaluación, claridad y expectativas responsables.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-12">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <article
                key={service.href}
                className={`aurum-card-hover aurum-surface flex h-full flex-col gap-5 rounded-3xl p-4 ${service.visual === "metabolic" ? "lg:col-span-5" : service.visual === "laser" ? "lg:col-span-4" : "lg:col-span-3"}`}
              >
                <EditorialVisual kind={service.visual} />
                <div className="flex flex-1 flex-col px-1 pb-1">
                  <div className="mb-4 flex items-center justify-between gap-4">
                    <p className="text-xs font-semibold uppercase text-[#7A5A12]">
                      {service.eyebrow}
                    </p>
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEF1EC] text-[#526757] ring-1 ring-[#DDE3DC]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                  <h3 className="font-serif text-2xl font-medium leading-tight text-[#151714]">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-xs font-semibold uppercase text-[#7A5A12]">
                    {service.title} — {pricingByHref.get(service.href)}
                  </p>
                  <p className="mt-3 text-sm font-semibold leading-relaxed text-[#171717]">
                    {service.benefit}
                  </p>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#68645D]">
                    {service.copy}
                  </p>
                  <Link
                    href={service.href}
                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#526757] transition-colors hover:text-[#171717]"
                  >
                    Ver servicio y precios
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
