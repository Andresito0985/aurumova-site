"use client";

import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { whatsappLink } from "@/content/site";
import { trackWhatsAppClick } from "@/lib/tracking";
import MagneticCTA from "@/components/motion/MagneticCTA";

interface CTABannerProps {
  title?: string;
  subtitle?: string;
  ctaText?: string;
  ctaMessage?: string;
  ctaHref?: string;
  variant?: "gold" | "dark" | "cream";
  secondaryHref?: string;
  secondaryText?: string;
  trackingSource?: string;
  disclaimerText?: string;
}

export default function CTABanner({
  title = "¿Listo para dar el primer paso?",
  subtitle = "Coordina una evaluación para revisar disponibilidad, objetivos y próximos pasos.",
  ctaText = "Coordinar evaluación",
  ctaMessage = "Hola, quiero coordinar una evaluación en Aurum Nova Wellness Clinic.",
  ctaHref,
  variant = "gold",
  secondaryHref,
  secondaryText,
  trackingSource = "cta_banner",
  disclaimerText = "Requiere evaluación individual. No todos los pacientes califican para todos los servicios.",
}: CTABannerProps) {
  const isDark = variant === "dark";
  const isGold = variant === "gold";
  return (
    <section
      className={`relative overflow-hidden px-4 py-16 sm:px-6 md:py-20 lg:px-8 ${
        isDark ? "bg-[#1A1E1B]" : isGold ? "bg-[#E8E1CF]" : "bg-[#F8F7F3]"
      }`}
    >
      <div className="aurum-tech-grid pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />
      <div className="relative mx-auto max-w-3xl text-center">
        <div>
          <h2
            className={`mb-4 font-serif text-3xl font-medium tracking-[-0.025em] sm:text-4xl ${
              isDark ? "text-white" : isGold ? "text-[#1A1A1A]" : "text-[#1A1A1A]"
            }`}
          >
            {title}
          </h2>
          <p
            className={`text-base leading-relaxed mb-8 ${
              isDark ? "text-[#9A9A9A]" : isGold ? "text-[#1A1A1A]/75" : "text-[#6B6B6B]"
            }`}
          >
            {subtitle}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            {ctaHref ? (
              <MagneticCTA strength={6}>
                <Link
                  href={ctaHref}
                  className={`inline-flex items-center justify-center gap-2 font-semibold px-7 py-3.5 rounded-full text-base transition-all duration-200 ring-1 ring-black/5 ${
                    isDark
                      ? "bg-[#C9A84C] hover:bg-[#A8872E] text-[#1A1A1A] shadow-[0_12px_36px_-10px_rgba(201,168,76,0.55)] hover:shadow-[0_16px_44px_-10px_rgba(201,168,76,0.7)]"
                      : isGold
                      ? "bg-[#1A1A1A] hover:bg-[#0A0A0A] text-white shadow-[0_12px_36px_-10px_rgba(0,0,0,0.4)]"
                      : "bg-[#C9A84C] hover:bg-[#A8872E] text-[#1A1A1A] shadow-[0_10px_30px_-10px_rgba(201,168,76,0.55)] hover:shadow-[0_14px_40px_-10px_rgba(201,168,76,0.7)]"
                  }`}
                >
                  <ArrowRight className="w-4 h-4" />
                  {ctaText}
                </Link>
              </MagneticCTA>
            ) : (
              <MagneticCTA strength={6}>
                <a
                  href={whatsappLink(ctaMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppClick(trackingSource)}
                  className={`inline-flex items-center justify-center gap-2 font-semibold px-7 py-3.5 rounded-full text-base transition-all duration-200 ring-1 ring-black/5 ${
                  isDark
                    ? "bg-[#C9A84C] hover:bg-[#A8872E] text-[#1A1A1A] shadow-[0_12px_36px_-10px_rgba(201,168,76,0.55)] hover:shadow-[0_16px_44px_-10px_rgba(201,168,76,0.7)]"
                    : isGold
                    ? "bg-[#1A1A1A] hover:bg-[#0A0A0A] text-white shadow-[0_12px_36px_-10px_rgba(0,0,0,0.4)]"
                    : "bg-[#C9A84C] hover:bg-[#A8872E] text-[#1A1A1A] shadow-[0_10px_30px_-10px_rgba(201,168,76,0.55)] hover:shadow-[0_14px_40px_-10px_rgba(201,168,76,0.7)]"
                  }`}
                >
                  <MessageCircle className="w-4 h-4" />
                  {ctaText}
                </a>
              </MagneticCTA>
            )}
            {secondaryHref && secondaryText && (
              <a
                href={secondaryHref}
                className={`inline-flex items-center justify-center gap-2 font-semibold px-7 py-3.5 rounded-full text-base transition-all duration-200 border ${
                  isDark
                    ? "border-white/10 hover:border-white/30 text-white"
                    : isGold
                    ? "border-[#1A1A1A]/40 hover:border-[#1A1A1A] text-[#1A1A1A]"
                    : "border-[#E8E4DA] hover:border-[#C9A84C] text-[#3D3D3D] hover:text-[#C9A84C]"
                }`}
              >
                {secondaryText}
                <ArrowRight className="w-4 h-4" />
              </a>
            )}
          </div>
          <p
            className={`mt-4 text-xs ${
              isDark ? "text-[#6B6B6B]" : isGold ? "text-[#1A1A1A]/65" : "text-[#9A9A9A]"
            }`}
          >
            {disclaimerText}
          </p>
        </div>
      </div>
    </section>
  );
}
