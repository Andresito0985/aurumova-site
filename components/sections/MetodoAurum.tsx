"use client";

// MetodoAurum (refactored)
// ---------------------------------------------------------------------------
// The 4-card grid is replaced by a vertical narrative timeline:
// Evaluar · Personalizar · Medir · Ajustar. Each step is an editorial row
// with a large gold number on the left and a title + body on the right.
// Connected by a thin vertical hairline so the section reads as a single
// continuous method, not as four detached tiles.
//
// All 4 step contents (`number`, `word`, `title`, `description`) are
// preserved verbatim from the previous version.

import { motion, useReducedMotion } from "framer-motion";
import HeadlineReveal from "@/components/motion/HeadlineReveal";
import { DUR, EASE_OUT_QUART } from "@/components/motion/easing";

interface Step {
  number: string;
  word: string;
  title: string;
  description: string;
}

const steps: Step[] = [
  {
    number: "01",
    word: "Evaluar",
    title: "Evaluación clínica completa",
    description:
      "Historial médico, análisis de laboratorio, composición corporal y perfil metabólico. No comenzamos sin saber quién eres clínicamente.",
  },
  {
    number: "02",
    word: "Personalizar",
    title: "Protocolo diseñado para ti",
    description:
      "El médico diseña tu plan. No hay paquetes genéricos — cada protocolo responde a tu perfil, objetivos y condiciones individuales.",
  },
  {
    number: "03",
    word: "Medir",
    title: "Métricas clínicas reales",
    description:
      "Peso, circunferencias, composición corporal, apetito, tolerancia y adherencia. El progreso se documenta, no se imagina.",
  },
  {
    number: "04",
    word: "Optimizar",
    title: "Ajuste continuo del protocolo",
    description:
      "El médico revisa tu respuesta mensualmente y ajusta el plan. Un programa que no evoluciona contigo no es personalizado.",
  },
];

export default function MetodoAurum() {
  const reduce = useReducedMotion();

  return (
    <section className="section-padding relative overflow-hidden bg-[#1A1A1A]">
      {/* Subtle gold radial accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(ellipse at 14% 14%, rgba(201,168,76,0.18) 0%, transparent 55%), radial-gradient(ellipse at 86% 86%, rgba(168,135,46,0.12) 0%, transparent 60%)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A84C]/40 to-transparent"
      />

      <div className="container-max relative z-10">
        <div className="mb-12 max-w-2xl sm:mb-16">
          <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-widest text-[#E2C97E]">
            Cómo trabajamos
          </span>
          <HeadlineReveal
            as="h2"
            onMount={false}
            delay={0.05}
            className="mb-4 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.02em] leading-[1.05] text-white"
          >
            El método{" "}
            <span className="text-[#E2C97E]">Aurum</span>
          </HeadlineReveal>
          <p className="max-w-xl text-base sm:text-lg leading-relaxed text-[#9A9A9A]">
            Cuatro pasos que definen cómo trabajamos: sin atajos, sin promesas
            vacías, con precisión clínica en cada etapa del proceso.
          </p>
        </div>

        {/* Vertical narrative timeline */}
        <div className="relative max-w-4xl">
          {/* Connecting hairline behind the step numbers */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-[1.65rem] top-3 bottom-3 hidden w-px bg-gradient-to-b from-[#C9A84C]/45 via-[#C9A84C]/20 to-transparent sm:block sm:left-[2.2rem]"
          />

          <ol className="space-y-12 sm:space-y-14">
            {steps.map((step, i) => (
              <motion.li
                key={step.number}
                initial={reduce ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px 0px" }}
                transition={
                  reduce
                    ? { duration: 0 }
                    : {
                        duration: DUR.slow,
                        delay: i * 0.08,
                        ease: EASE_OUT_QUART,
                      }
                }
                className="relative flex items-start gap-5 sm:gap-7"
              >
                {/* Gold step number — large editorial display */}
                <span
                  aria-hidden="true"
                  className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#1A1A1A] ring-1 ring-[#C9A84C]/35 shadow-[0_8px_24px_-12px_rgba(201,168,76,0.45)] sm:h-[3.6rem] sm:w-[3.6rem]"
                >
                  <span className="text-base font-bold tracking-tight text-[#E2C97E] sm:text-lg">
                    {step.number}
                  </span>
                </span>

                <div className="flex-1 pt-1.5">
                  <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.32em] text-[#E2C97E]">
                    {step.word}
                  </p>
                  <h3 className="mb-3 text-xl sm:text-2xl font-semibold leading-tight text-white">
                    {step.title}
                  </h3>
                  <p className="max-w-2xl text-sm sm:text-base leading-relaxed text-[#BDB7AA]">
                    {step.description}
                  </p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>

        <p className="mt-12 max-w-2xl text-xs leading-relaxed text-[#6B6B6B]">
          Cada paso del método se aplica según el servicio y el caso clínico
          individual. La elegibilidad para protocolos específicos se confirma
          únicamente durante la evaluación profesional.
        </p>
      </div>
    </section>
  );
}
