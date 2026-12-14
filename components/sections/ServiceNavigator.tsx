import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { siteConfig } from "@/content/site";

interface ServiceNavigatorProps {
  currentHref: string;
}

export default function ServiceNavigator({ currentHref }: ServiceNavigatorProps) {
  const relatedServices = siteConfig.activeServices.filter(
    (service) => service.href !== currentHref,
  );

  return (
    <section
      aria-labelledby="related-services-heading"
      className="border-y border-[#E6E0D5] bg-[#F8F7F3] px-4 py-10 sm:px-6 lg:px-8"
    >
      <div className="container-max grid gap-6 lg:grid-cols-[0.72fr_1.28fr] lg:items-center">
        <div>
          <p className="aurum-eyebrow mb-3">Otras rutas</p>
          <h2
            id="related-services-heading"
            className="font-serif text-3xl font-medium leading-tight tracking-[-0.025em] text-[#151714]"
          >
            Compara antes de coordinar.
          </h2>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#68645D]">
            Revisa los otros servicios activos o coordina una evaluación si aún no
            sabes cuál es el punto de partida adecuado.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {relatedServices.map((service) => (
            <Link
              key={service.href}
              href={service.href}
              className="aurum-card-hover flex min-h-28 flex-col justify-between rounded-2xl border border-black/[0.07] bg-white p-4"
            >
              <span>
                <span className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#7A5A12]">
                  {service.price}
                </span>
                <span className="mt-2 block text-base font-semibold text-[#171717]">
                  {service.label}
                </span>
              </span>
              <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#526757]">
                Ver servicio
                <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          ))}
          <Link
            href="/agendar-evaluacion#formulario-contacto"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#1B211D] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#354438] sm:col-span-2"
          >
            <MessageCircle className="h-4 w-4" />
            Ayúdame a elegir al coordinar
          </Link>
        </div>
      </div>
    </section>
  );
}
