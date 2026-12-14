"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import {
  formatCurrency,
  laserSixSessionPackages,
  whatsappLink,
} from "@/content/site";

const CTA_MSG =
  "Hola, quiero coordinar una evaluación para Láser Diodo en Aurum Nova.";

export default function LaserPackages() {
  return (
    <section id="planes-laser" className="section-padding scroll-mt-24 bg-white">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mb-10 max-w-2xl text-center"
        >
          <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#C9A84C]/25 bg-[#FAF8F4] px-3 py-1 text-xs font-semibold uppercase tracking-widest text-[#A8872E]">
            <Sparkles className="h-3.5 w-3.5" />
            Paquetes de seis sesiones
          </span>
          <h2 className="mb-4 text-2xl font-semibold text-[#1A1A1A] sm:text-3xl">
            Paquetes oficiales por zona
          </h2>
          <p className="text-sm leading-relaxed text-[#6B6B6B] sm:text-base">
            Cada paquete corresponde a seis sesiones de la misma zona. La
            frecuencia y continuidad se orientan durante la evaluación.
          </p>
        </motion.div>

        <div className="mx-auto max-w-4xl rounded-2xl border border-[#E8E4DA] bg-[#FAF8F4] p-5">
          <ul className="divide-y divide-[#E8E4DA]">
            {laserSixSessionPackages.map((pkg, i) => (
              <motion.li
                key={pkg.zone}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.03 }}
                className="grid gap-3 py-3 text-sm sm:grid-cols-[1fr_auto]"
              >
                <span className="font-semibold text-[#1A1A1A]">{pkg.zone}</span>
                <dl className="grid grid-cols-3 gap-4 text-right">
                  <div>
                    <dt className="text-[10px] font-semibold uppercase text-[#6B6B6B]">
                      Regular
                    </dt>
                    <dd className="font-semibold tabular-nums text-[#1A1A1A]">
                      {formatCurrency(pkg.regularPrice)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[10px] font-semibold uppercase text-[#6B6B6B]">
                      Paquete
                    </dt>
                    <dd className="font-semibold tabular-nums text-[#A8872E]">
                      {formatCurrency(pkg.packagePrice)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[10px] font-semibold uppercase text-[#6B6B6B]">
                      Ahorro
                    </dt>
                    <dd className="font-semibold tabular-nums text-[#1A1A1A]">
                      {formatCurrency(pkg.savings)}
                    </dd>
                  </div>
                </dl>
              </motion.li>
            ))}
          </ul>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mx-auto mt-6 max-w-2xl text-center"
        >
          <p className="text-xs leading-relaxed text-[#6B6B6B]">
            Los resultados pueden variar. La evaluación ayuda a definir zona,
            preparación y continuidad.
          </p>
          <a
            href={whatsappLink(CTA_MSG)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-[#C9A84C] px-6 py-3 text-sm font-semibold text-[#1A1A1A] transition-colors hover:bg-[#A8872E]"
          >
            Coordinar evaluación
            <ArrowRight className="h-4 w-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
