import Link from "next/link";
import { ArrowRight, MapPin, MessageCircle } from "lucide-react";
import { siteConfig, whatsappLink } from "@/content/site";
import EditorialMediaSlot from "@/components/media/EditorialMediaSlot";

const faqs = [
  {
    q: "¿La evaluación confirma si cualifico?",
    a: "Sí. La elegibilidad y el plan final dependen del historial, el objetivo, el servicio y los criterios profesionales aplicables.",
  },
  {
    q: "¿Puedo enviar información sensible por WhatsApp?",
    a: "No recomendamos enviar diagnósticos, medicamentos, laboratorios ni datos clínicos sensibles en el primer mensaje. Escríbenos solo para coordinar.",
  },
  {
    q: "¿Atienden sin cita?",
    a: siteConfig.appointmentOnly,
  },
];

export default function HomeFinalDetails() {
  return (
    <section className="bg-white px-4 py-16 sm:px-6 md:py-20 lg:px-8">
      <div className="container-max">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <span className="aurum-eyebrow mb-4">
              Coordinar
            </span>
            <h2 className="mb-5 font-serif text-4xl font-medium leading-[1.02] tracking-[-0.03em] text-[#151714] sm:text-5xl">
              Precios iniciales, ubicación y próximos pasos.
            </h2>
            <p className="text-base leading-relaxed text-[#68645D]">
              Los precios son referencias iniciales. El plan, frecuencia e
              inversión final se confirman durante la evaluación correspondiente.
            </p>

            <div className="mt-8 grid gap-3">
              {siteConfig.activeServices.map((service) => (
                <Link
                  key={service.href}
                  href={service.href}
                  className="aurum-card-hover flex items-center justify-between gap-4 rounded-2xl border border-black/[0.07] bg-[#F4F5F1] px-5 py-4"
                >
                  <span>
                    <span className="block text-sm font-semibold text-[#171717]">
                      {service.label}
                    </span>
                    <span className="mt-1 block text-xs text-[#68645D]">
                      {service.priceNote}
                    </span>
                  </span>
                  <span className="text-sm font-semibold text-[#7A5A12]">
                    {service.price}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          <div className="grid gap-5">
            <div className="aurum-surface rounded-2xl p-6">
              <h3 className="text-base font-semibold text-[#171717]">Ubicación y horario</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#68645D]">
                {siteConfig.address}
                <span className="block">{siteConfig.landmarkNote}</span>
              </p>
              <div className="mt-4 grid gap-1 text-sm leading-relaxed text-[#171717]">
                {siteConfig.displayHours.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </div>
              <a
                href={siteConfig.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-tracking-source="home_final_location"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#7A5A12] hover:text-[#171717]"
              >
                <MapPin className="h-4 w-4" />
                Ver ubicación
              </a>
            </div>

            <EditorialMediaSlot
              category="home-location"
            />

            <div className="aurum-surface rounded-2xl p-6">
              <h3 className="text-base font-semibold text-[#171717]">Preguntas clave</h3>
              <div className="mt-4 divide-y divide-[#E6E0D5]">
                {faqs.map((item) => (
                  <details key={item.q} className="group py-3 first:pt-0 last:pb-0">
                    <summary className="cursor-pointer list-none text-sm font-semibold text-[#171717]">
                      {item.q}
                    </summary>
                    <p className="mt-2 text-sm leading-relaxed text-[#68645D]">{item.a}</p>
                  </details>
                ))}
              </div>
              <Link
                href="/preguntas-frecuentes"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#7A5A12] hover:text-[#171717]"
              >
                Ver preguntas frecuentes
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="relative overflow-hidden rounded-3xl bg-[#1A1E1B] p-7 text-white shadow-[0_38px_80px_-48px_rgba(21,23,20,0.75)]">
              <div className="aurum-tech-grid pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />
              <div className="relative">
              <h3 className="text-xl font-semibold">¿Quieres coordinar tu evaluación?</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/70">
                Escríbenos con un mensaje general y el equipo te orienta sobre
                disponibilidad y próximos pasos.
              </p>
              <a
                href={whatsappLink("Hola, quiero coordinar una evaluación en Aurum Nova Wellness Clinic.")}
                target="_blank"
                rel="noopener noreferrer"
                data-tracking-source="home_final_primary"
                className="mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#B99B55] px-6 py-3 text-sm font-semibold text-[#171717] transition-colors hover:bg-[#D8C78D]"
              >
                <MessageCircle className="h-4 w-4" />
                Coordinar evaluación
              </a>
              <p className="mt-4 text-xs leading-relaxed text-white/55">
                Información educativa. No sustituye una evaluación profesional;
                resultados y elegibilidad pueden variar.
              </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
