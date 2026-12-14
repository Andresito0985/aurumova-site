"use client";

// ServiceQuickSelector
// ---------------------------------------------------------------------------
// Mobile-first service finder for /servicios. Renders a row of category
// chips followed by a clean grid of compact service pills. Selecting a
// category filters the pills client-side. Each pill is a direct link to
// its service route — no checkout flow, no add-to-cart, no in-page modal.
//
// Apple-like posture:
//   - one filter row, gold-accent for the active chip
//   - generous spacing, no badges, no counts, no clutter
//   - motif on the left, title + 1-line goal, ArrowRight on hover
//
// Compliance: never claims, never prices. The catalog lives in
// content/service-visuals.ts and stays the source of truth.

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  serviceCategories,
  serviceVisuals,
  type ServiceCategory,
  type ServiceVisualEntry,
} from "@/content/service-visuals";
import ServiceMotif from "./ServiceMotif";

export interface ServiceQuickSelectorProps {
  /** Optional pre-selected category id. Defaults to "all". */
  initialCategory?: ServiceCategory | "all";
  /** Section title. */
  title?: string;
  /** Section subtitle. */
  subtitle?: string;
}

/**
 * Compact category-chip + pill-grid selector.
 *
 * @example
 *   <ServiceQuickSelector />
 */
export default function ServiceQuickSelector({
  initialCategory = "all",
  title = "Encuentra tu servicio en segundos",
  subtitle = "Filtra por categoría o explora todos los servicios disponibles.",
}: ServiceQuickSelectorProps) {
  const [active, setActive] = useState<ServiceCategory | "all">(
    initialCategory,
  );

  const filtered: ServiceVisualEntry[] = useMemo(() => {
    if (active === "all") return serviceVisuals;
    return serviceVisuals.filter((s) => s.category === active);
  }, [active]);

  return (
    <section
      id="quick-selector"
      className="section-padding bg-white"
      aria-labelledby="quick-selector-title"
    >
      <div className="container-max">
        <div className="mb-8 max-w-2xl sm:mb-10">
          <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-widest text-[#C9A84C]">
            Selector rápido
          </span>
          <h2
            id="quick-selector-title"
            className="text-3xl sm:text-4xl font-semibold tracking-[-0.02em] leading-[1.05] text-[#1A1A1A] mb-3"
          >
            {title}
          </h2>
          <p className="text-base text-[#6B6B6B] leading-relaxed">{subtitle}</p>
        </div>

        {/* Category chips — horizontal scroll on mobile, wrap on lg+ */}
        <div
          role="tablist"
          aria-label="Categorías de servicios"
          className="no-scrollbar -mx-4 mb-8 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
        >
          {serviceCategories.map((cat) => {
            const isActive = active === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActive(cat.id)}
                className={
                  isActive
                    ? "inline-flex shrink-0 items-center gap-2 rounded-full bg-[#C9A84C] px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#1A1A1A] ring-1 ring-[#A8872E]/30 shadow-[0_8px_24px_-12px_rgba(201,168,76,0.55)] transition-all duration-200"
                    : "inline-flex shrink-0 items-center gap-2 rounded-full border border-[#E8E4DA] bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#6B6B6B] hover:border-[#C9A84C]/45 hover:text-[#A8872E] transition-all duration-200"
                }
                title={cat.longLabel}
              >
                <span
                  aria-hidden="true"
                  className={
                    isActive
                      ? "h-1.5 w-1.5 rounded-full bg-[#1A1A1A]/65"
                      : "h-1.5 w-1.5 rounded-full bg-[#C9A84C]"
                  }
                />
                {cat.shortLabel}
              </button>
            );
          })}
        </div>

        {/* Service pills */}
        {filtered.length === 0 ? (
          <p className="rounded-2xl border border-[#E8E4DA] bg-[#FAF8F4] p-6 text-center text-sm text-[#6B6B6B]">
            No hay servicios en esta categoría.
          </p>
        ) : (
          <ul
            className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3"
            aria-live="polite"
          >
            {filtered.map((service) => (
              <li key={service.id}>
                <Link
                  href={service.route}
                  className="group flex h-full items-center gap-4 rounded-2xl border border-[#E8E4DA] bg-white p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C9A84C]/40 hover:shadow-[0_18px_42px_-26px_rgba(0,0,0,0.18)]"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FAF8F4] ring-1 ring-[#E8E4DA] group-hover:ring-[#C9A84C]/35 transition-all duration-200">
                    <ServiceMotif
                      motif={service.motif}
                      className="h-7 w-7"
                      ariaLabel={`Motivo visual de ${service.serviceName}`}
                    />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold leading-snug text-[#1A1A1A]">
                      {service.shortLabel}
                    </p>
                    <p className="mt-0.5 truncate text-xs leading-snug text-[#6B6B6B]">
                      {service.goal}
                    </p>
                  </div>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-[#C9A84C] opacity-50 transition-all duration-200 group-hover:translate-x-1 group-hover:opacity-100"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>
        )}

        <p className="mt-6 max-w-2xl text-xs leading-relaxed text-[#9A9A9A]">
          Cada servicio puede requerir evaluación clínica. Los resultados
          pueden variar. La recomendación final depende del historial, metas y
          criterio profesional.
        </p>
      </div>
    </section>
  );
}
