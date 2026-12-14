"use client";

// HomeWhyAurum
// ---------------------------------------------------------------------------
// "Why choose Aurum Nova" — redesigned as an elegant differentiators grid.
// Replaces the previous <PremiumComparisonTable> head-to-head (which framed a
// generic "competitor" column) with a clean, minimal, Apple-like list of what
// Aurum Nova offers. Self-contained: robust flex/grid, no spanning grid tricks.
//
// Compliance: every item describes the *service experience / process*, not
// clinical outcomes. No guarantees, no superlatives, no risk-free claims.

import { motion, useReducedMotion } from "framer-motion";
import {
  ClipboardList,
  Stethoscope,
  LineChart,
  LayoutGrid,
  MessageCircle,
  ShieldCheck,
  UserCheck,
  type LucideIcon,
} from "lucide-react";
import HeadlineReveal from "@/components/motion/HeadlineReveal";
import { DUR, EASE_OUT_QUART } from "@/components/motion/easing";

type Differentiator = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const differentiators: Differentiator[] = [
  {
    icon: ClipboardList,
    title: "Evaluación inicial personalizada",
    description: "Tu proceso parte de una evaluación individual, no de un paquete genérico.",
  },
  {
    icon: Stethoscope,
    title: "Protocolo individual",
    description: "El plan se orienta según tu perfil, historial, objetivos y respuesta individual.",
  },
  {
    icon: LineChart,
    title: "Seguimiento estructurado con métricas",
    description: "El progreso se documenta y se ajusta — no se asume.",
  },
  {
    icon: UserCheck,
    title: "Revisión de elegibilidad",
    description: "La seguridad y la candidatura se revisan antes de recomendar un protocolo.",
  },
  {
    icon: MessageCircle,
    title: "Comunicación clara",
    description: "Te explicamos qué esperar, qué requiere evaluación y cuándo consultar.",
  },
  {
    icon: ShieldCheck,
    title: "Entorno clínico premium y privado",
    description: "Sesiones cuidadas en un espacio discreto y moderno en Arecibo.",
  },
  {
    icon: LayoutGrid,
    title: "Equipo profesional",
    description: "Una experiencia organizada, cercana y centrada en criterios responsables.",
  },
];

export default function HomeWhyAurum() {
  const reduce = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#FAF8F4] via-[#F4EBD0]/25 to-[#FAF8F4] px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
      <div className="container-max">
        {/* Editorial header */}
        <div className="mx-auto mb-12 max-w-[720px] text-center sm:mb-16">
          <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-widest text-[#7A5A12]">
            Por qué Aurum Nova
          </span>
          <HeadlineReveal
            as="h2"
            onMount={false}
            delay={0.05}
            className="mb-5 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-normal leading-[1.04] text-[#1A1A1A]"
          >
            Una experiencia organizada desde{" "}
            <span className="text-[#A8872E]">la primera evaluación</span>
          </HeadlineReveal>
          <p className="mx-auto max-w-[560px] text-base sm:text-lg leading-relaxed text-[#6B6B6B]">
            Señales concretas de confianza para que entiendas cómo se toma cada
            decisión antes de comenzar.
          </p>
        </div>

        {/* Differentiators card */}
        <div className="mx-auto max-w-[1040px] rounded-2xl border border-[#E8E4DA] bg-white p-6 sm:p-8 lg:p-12 shadow-[0_40px_120px_-50px_rgba(0,0,0,0.22)]">
          <ul className="grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2 lg:gap-x-14 lg:gap-y-10">
            {differentiators.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.li
                  key={item.title}
                  initial={reduce ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px 0px" }}
                  transition={
                    reduce
                      ? { duration: 0 }
                      : { duration: DUR.base, delay: (i % 2) * 0.06 + Math.floor(i / 2) * 0.08, ease: EASE_OUT_QUART }
                  }
                  className="flex items-start gap-4"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#C9A84C]/10 ring-1 ring-[#C9A84C]/20">
                    <Icon className="h-5 w-5 text-[#A8872E]" aria-hidden="true" />
                  </span>
                  <div className="pt-0.5">
                    <h3 className="text-base sm:text-lg font-semibold leading-snug text-[#1A1A1A]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#6B6B6B]">
                      {item.description}
                    </p>
                  </div>
                </motion.li>
              );
            })}
          </ul>
        </div>

        {/* Compliance disclaimer */}
        <div className="mx-auto mt-10 max-w-[720px] rounded-xl border border-[#E8E4DA] bg-[#FAF8F4]/65 px-5 py-4 backdrop-blur-sm">
          <p className="text-center text-xs leading-relaxed text-[#6B6B6B]">
            Descripción general del enfoque de servicio. No representa resultados
            clínicos garantizados; cada caso se evalúa individualmente y los
            resultados pueden variar.
          </p>
        </div>
      </div>
    </section>
  );
}
