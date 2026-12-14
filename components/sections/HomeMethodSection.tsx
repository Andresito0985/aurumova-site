import { CheckCircle2 } from "lucide-react";
import { siteConfig } from "@/content/site";

const methodCopy = [
  {
    title: "No tratamientos aislados",
    text: "Aurum Nova estructura procesos de salud y bienestar con inicio, seguimiento y revisión.",
  },
  {
    title: "Claridad antes de decidir",
    text: "La evaluación ayuda a confirmar expectativas, elegibilidad y próximos pasos.",
  },
  {
    title: "Acompañamiento medible",
    text: "El cuidado continúa después de la visita con comunicación y documentación organizada.",
  },
];

export default function HomeMethodSection() {
  return (
    <section className="relative overflow-hidden bg-[#1A1E1B] px-4 py-16 text-white sm:px-6 md:py-20 lg:px-8">
      <div className="aurum-tech-grid pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />
      <div className="container-max grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        <div className="relative">
          <span className="mb-4 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D8C78D]">
            Método Aurum Nova
          </span>
          <h2 className="mb-6 font-serif text-4xl font-medium leading-[1.02] tracking-[-0.03em] text-white sm:text-5xl lg:text-6xl">
            Evaluamos. Personalizamos. Acompañamos. Medimos.
          </h2>
          <p className="text-base leading-relaxed text-white/65 sm:text-lg">
            La diferencia no está en prometer más. Está en ordenar el proceso
            para que cada recomendación tenga contexto, seguimiento y criterio.
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            {siteConfig.aurumMethod.map((step) => (
              <span
                key={step}
                className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1.5 text-xs font-semibold text-white/75"
              >
                {step}
              </span>
            ))}
          </div>
        </div>

        <div className="relative grid gap-4">
          {methodCopy.map((item, index) => (
            <article
              key={item.title}
              className="flex gap-4 rounded-2xl border border-white/10 bg-white/[0.055] p-5 backdrop-blur-sm transition-colors hover:border-[#D8C78D]/35 hover:bg-white/[0.075]"
            >
              <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#D8C78D] text-[#1A1E1B]">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#D8C78D]">0{index + 1}</p>
                <h3 className="mt-1 text-base font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">{item.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
