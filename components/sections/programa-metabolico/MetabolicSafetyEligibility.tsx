import { AlertCircle, CheckCircle2, ShieldCheck } from "lucide-react";

const goodFit = [
  "Personas que buscan estructura y seguimiento para objetivos metabólicos o de peso.",
  "Pacientes que desean orientación organizada antes de iniciar cambios de hábitos.",
  "Personas que necesitan revisar progreso, tolerancia y adherencia con mayor claridad.",
];

const needsCaution = [
  "Embarazo, lactancia o cambios médicos recientes.",
  "Condiciones crónicas no controladas o medicamentos que requieren revisión cuidadosa.",
  "Síntomas nuevos, eventos agudos o situaciones que deben atenderse con un profesional médico.",
];

export default function MetabolicSafetyEligibility() {
  return (
    <section className="section-padding bg-white">
      <div className="container-max">
        <div className="mb-10 max-w-2xl">
          <span className="mb-3 inline-block text-xs font-semibold uppercase text-[#7A5A12]">
            Seguridad y elegibilidad
          </span>
          <h2 className="mb-4 text-3xl font-semibold leading-[1.08] text-[#171717] sm:text-4xl">
            Primero se confirma si el proceso tiene sentido para ti.
          </h2>
          <p className="text-base leading-relaxed text-[#68645D]">
            La evaluación no es una formalidad. Ayuda a identificar cuándo el
            programa puede ser útil, cuándo debe ajustarse y cuándo conviene
            coordinar con otro profesional.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-2">
          <article className="rounded-lg border border-[#E6E0D5] bg-[#F7F5F0] p-5">
            <CheckCircle2 className="h-5 w-5 text-[#B99B55]" />
            <h3 className="mt-4 text-xl font-semibold text-[#171717]">
              Puede ser una buena ruta si buscas
            </h3>
            <ul className="mt-5 grid gap-3">
              {goodFit.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed text-[#68645D]">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B99B55]" />
                  {item}
                </li>
              ))}
            </ul>
          </article>

          <article className="rounded-lg border border-[#E6E0D5] bg-white p-5">
            <AlertCircle className="h-5 w-5 text-[#B99B55]" />
            <h3 className="mt-4 text-xl font-semibold text-[#171717]">
              Hay casos que requieren más cautela
            </h3>
            <ul className="mt-5 grid gap-3">
              {needsCaution.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed text-[#68645D]">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B99B55]" />
                  {item}
                </li>
              ))}
            </ul>
          </article>
        </div>

        <div className="mt-5 rounded-lg border border-[#E6E0D5] bg-[#F7F5F0] p-5">
          <div className="flex gap-4">
            <ShieldCheck className="mt-1 h-5 w-5 shrink-0 text-[#B99B55]" />
            <div>
              <h3 className="text-base font-semibold text-[#171717]">
                Alcance responsable
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#68645D]">
                Aurum Nova no es un servicio de emergencias y este sitio no
                sustituye diagnóstico, prescripción ni manejo médico. El
                programa se presenta como evaluación profesional, orientación y
                seguimiento; si un caso requiere atención médica externa, el
                equipo orienta próximos pasos responsables.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
