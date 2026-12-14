import { ArrowRight, CheckCircle2 } from "lucide-react";
import { whatsappLink } from "@/content/site";

const includes = [
  "Evaluación profesional inicial del objetivo y punto de partida.",
  "Orientación individual sobre hábitos, estructura y expectativas realistas.",
  "Seguimiento organizado de progreso, tolerancia y adherencia.",
  "Revisión de próximos pasos según respuesta individual.",
];

const CTA_MESSAGE =
  "Hola, quiero coordinar una evaluación para el Programa de Optimización Metabólica de Aurum Nova.";

export default function MetabolicPricing() {
  return (
    <section id="precio" className="section-padding scroll-mt-24 bg-[#F7F5F0]">
      <div className="container-max grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <span className="mb-3 inline-block text-xs font-semibold uppercase text-[#7A5A12]">
            Precio inicial
          </span>
          <h2 className="mb-4 text-3xl font-semibold leading-[1.08] text-[#171717] sm:text-4xl">
            Programa mensual desde $350.
          </h2>
          <p className="text-base leading-relaxed text-[#68645D]">
            Esta cifra funciona como punto de partida para orientar la primera
            conversación. La recomendación final, frecuencia y continuidad se
            confirman durante la evaluación.
          </p>
        </div>

        <div className="rounded-lg border border-[#E6E0D5] bg-white p-5 shadow-[0_18px_50px_-42px_rgba(23,23,23,0.28)]">
          <p className="text-xs font-semibold uppercase text-[#7A5A12]">
            Qué puede incluir
          </p>
          <ul className="mt-5 grid gap-3">
            {includes.map((item) => (
              <li key={item} className="flex gap-3 text-sm leading-relaxed text-[#68645D]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B99B55]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={whatsappLink(CTA_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#B99B55] px-6 py-3 text-sm font-semibold text-[#171717] transition-colors hover:bg-[#8F7331]"
          >
            Coordinar evaluación
            <ArrowRight className="h-4 w-4" />
          </a>
          <p className="mt-4 text-xs leading-relaxed text-[#68645D]">
            No se prometen resultados, pérdida de peso ni elegibilidad. Esta
            página no anuncia medicamentos, prescripciones, inyectables ni
            órdenes de laboratorio como servicio activo confirmado.
          </p>
        </div>
      </div>
    </section>
  );
}
