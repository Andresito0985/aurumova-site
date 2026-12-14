import Link from "next/link";
import { ChevronLeft, MessageCircle } from "lucide-react";
import { whatsappLink } from "@/content/site";
import ProductHeroBlock from "@/components/visual/ProductHeroBlock";
import EditorialMediaSlot from "@/components/media/EditorialMediaSlot";
import { hasApprovedMedia } from "@/content/media";

const CTA_WHATSAPP_MESSAGE =
  "Hola, quiero coordinar una evaluación para el Programa de Optimización Metabólica de Aurum Nova.";

export default function MetabolicHero() {
  return (
    <ProductHeroBlock
      variant="cream"
      eyebrow="Optimización Metabólica"
      headline="Estructura para trabajar objetivos metabólicos"
      highlight="con seguimiento"
      subhead="No es solo bajar peso. Es evaluar, orientar, acompañar y medir de forma responsable."
      supportingText="El programa parte de una evaluación profesional y organiza hábitos, métricas, tolerancia y próximos pasos según tu punto de partida."
      primaryCta={{
        label: "Coordinar evaluación",
        href: whatsappLink(CTA_WHATSAPP_MESSAGE),
        external: true,
        icon: <MessageCircle className="h-4 w-4" />,
      }}
      secondaryCta={{
        label: "Conocer el proceso",
        href: "#como-trabajamos",
      }}
      footnote="Información educativa. La evaluación no garantiza elegibilidad, intervención específica ni resultados. Evita enviar información clínica sensible por WhatsApp."
      topSlot={
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs text-[#9A9A9A] transition-colors hover:text-[#B99B55]"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
          Inicio
        </Link>
      }
      visual={
        hasApprovedMedia("metabolic-hero") ? (
          <EditorialMediaSlot
            category="metabolic-hero"
          />
        ) : undefined
      }
    />
  );
}
