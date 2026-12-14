"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ClipboardList, LineChart, MessageCircle, Stethoscope } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: MessageCircle,
    title: "Coordinas tu evaluación",
    description:
      "Escribes por WhatsApp o llamas a la clínica para consultar disponibilidad y el servicio de interés.",
  },
  {
    number: "02",
    icon: ClipboardList,
    title: "Revisamos tus objetivos y elegibilidad",
    description:
      "El equipo identifica tu punto de partida, revisa criterios básicos de seguridad y orienta el próximo paso.",
  },
  {
    number: "03",
    icon: Stethoscope,
    title: "Recibes orientación y un plan individualizado",
    description:
      "La recomendación se ajusta a tu caso y a la evaluación correspondiente; no todos los pacientes califican.",
  },
  {
    number: "04",
    icon: LineChart,
    title: "Acompañamos y medimos tu progreso",
    description:
      "El seguimiento documenta respuesta, tolerancia y avances para ajustar el proceso cuando sea necesario.",
  },
];

export default function HomeJourney() {
  const reduce = useReducedMotion();
  return (
    <section className="section-padding bg-white">
      <div className="container-max">
        <div className="max-w-3xl mb-12">
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-[#7A5A12] mb-3">
            Cómo funciona
          </span>
          <h2 className="text-3xl sm:text-4xl font-semibold text-[#1A1A1A] leading-tight mb-4">
            Cuatro pasos para comenzar con claridad
          </h2>
          <p className="text-base text-[#6B6B6B] leading-relaxed">
            En Aurum Nova el proceso no comienza con un producto, sino con
            entender tu punto de partida, tu elegibilidad y tus expectativas.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.number}
                initial={reduce ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={reduce ? { duration: 0 } : { delay: i * 0.08 }}
                className="relative flex h-full flex-col rounded-2xl border border-[#E8E4DA] bg-[#FAF8F4] p-6"
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white border border-[#E8E4DA]">
                    <Icon className="h-5 w-5 text-[#C9A84C]" />
                  </div>
                  <span className="text-xs font-bold tracking-widest text-[#7A5A12]">
                    {step.number}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-[#1A1A1A] mb-2 leading-snug">
                  {step.title}
                </h3>
                <p className="text-sm text-[#6B6B6B] leading-relaxed flex-1">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        <p className="mt-8 text-xs text-[#5F5F5F] max-w-2xl">
          La orientación inicial no diagnostica, prescribe ni garantiza
          elegibilidad. Cada plan depende de la evaluación correspondiente.
        </p>
      </div>
    </section>
  );
}
