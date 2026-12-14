"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { whatsappLink } from "@/content/site";
import { trackWhatsAppClick } from "@/lib/tracking";
import HeadlineReveal from "@/components/motion/HeadlineReveal";
import MagneticCTA from "@/components/motion/MagneticCTA";

interface PageHeroProps {
  badge?: string;
  title: string;
  highlight?: string;
  subtitle: string;
  ctaText: string;
  ctaMessage: string;
  ctaHref?: string;
  secondaryCtaText?: string;
  secondaryCtaHref?: string;
  disclaimer?: string;
  accentColor?: string;
  backHref?: string;
  backLabel?: string;
  trackingSource?: string;
}

export default function PageHero({
  badge,
  title,
  highlight,
  subtitle,
  ctaText,
  ctaMessage,
  ctaHref,
  secondaryCtaText,
  secondaryCtaHref,
  disclaimer,
  accentColor = "#C9A84C",
  backHref = "/",
  backLabel = "Inicio",
  trackingSource = "page_hero",
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-[#F8F7F3] pb-16 pt-28 lg:pb-20 lg:pt-32">
      <div className="aurum-tech-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-48 top-10 h-[32rem] w-[32rem] rounded-full bg-[#8FA493]/15 blur-3xl" aria-hidden="true" />
      <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-[#B99B55]/45 to-transparent" />

      <div className="container-max px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Breadcrumb */}
        <motion.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="flex items-center gap-2 mb-8"
        >
          <Link
            href={backHref}
            className="inline-flex items-center gap-1.5 text-xs text-[#9A9A9A] hover:text-[#C9A84C] transition-colors font-medium"
          >
            <ArrowLeft className="w-3 h-3" />
            {backLabel}
          </Link>
          {badge && (
            <>
              <span className="text-[#E8E4DA]">/</span>
              <span className="text-xs text-[#C9A84C] font-medium">{badge}</span>
            </>
          )}
        </motion.div>

        <div className="max-w-4xl">
          {badge && (
            <motion.div
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-black/[0.07] bg-white/75 px-4 py-2 shadow-sm backdrop-blur"
            >
              <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: accentColor }} />
              <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: accentColor }}>
                {badge}
              </span>
            </motion.div>
          )}

          <HeadlineReveal
            as="h1"
            delay={0}
            className="mb-6 font-serif text-5xl font-medium leading-[0.96] tracking-[-0.04em] text-[#151714] sm:text-6xl lg:text-[5.25rem]"
          >
            {title}
            {highlight && (
              <>
                {" "}
                <span className="text-[#526757]">{highlight}</span>
              </>
            )}
          </HeadlineReveal>

          <motion.p
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="mb-9 max-w-2xl text-lg leading-[1.75] text-[#5F635D]"
          >
            {subtitle}
          </motion.p>

          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="flex flex-col sm:flex-row gap-3"
          >
            <MagneticCTA strength={6}>
              {ctaHref ? (
                <Link href={ctaHref} className="aurum-button-primary text-base">
                  {ctaText}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              ) : (
                <a
                  href={whatsappLink(ctaMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppClick(trackingSource)}
                  className="aurum-button-primary text-base"
                >
                  {ctaText}
                  <ArrowRight className="w-4 h-4" />
                </a>
              )}
            </MagneticCTA>
            {secondaryCtaHref && secondaryCtaText && (
              <Link
                href={secondaryCtaHref}
                className="aurum-button-secondary text-base"
              >
                {secondaryCtaText}
              </Link>
            )}
          </motion.div>

          {disclaimer && (
            <motion.p
              initial={false}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.2 }}
              className="mt-4 text-xs text-[#9A9A9A]"
            >
              * {disclaimer}
            </motion.p>
          )}
        </div>
      </div>
    </section>
  );
}
