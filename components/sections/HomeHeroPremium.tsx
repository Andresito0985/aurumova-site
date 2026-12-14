import Link from "next/link";
import { ArrowRight, Check, MessageCircle, ShieldCheck } from "lucide-react";
import { siteConfig, whatsappLink } from "@/content/site";
import EditorialMediaSlot from "@/components/media/EditorialMediaSlot";
import { hasApprovedMedia } from "@/content/media";

const HERO_WHATSAPP_MESSAGE =
  "Hola, quiero coordinar una evaluación en Aurum Nova Wellness Clinic.";

export default function HomeHeroPremium() {
  const hasPhoto = hasApprovedMedia("home-hero");

  return (
    <section id="inicio" className="relative overflow-hidden bg-[#F8F7F3] px-4 pb-14 pt-28 sm:px-6 lg:px-8 lg:pb-20 lg:pt-32">
      <div className="aurum-tech-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-40 top-12 h-[34rem] w-[34rem] rounded-full bg-[#8FA493]/15 blur-3xl" aria-hidden="true" />
      <div className={`container-max relative grid items-center gap-12 lg:gap-16 ${hasPhoto ? "lg:grid-cols-[1.03fr_0.97fr]" : ""}`}>
        <div className="max-w-3xl">
          <p className="aurum-eyebrow mb-6">
            {siteConfig.tagline}
          </p>
          <h1 className="mb-6 max-w-4xl font-serif text-[3.45rem] font-medium leading-[0.92] tracking-[-0.045em] text-[#151714] sm:text-7xl lg:text-[5.25rem]">
            El cuidado no termina en la consulta.
          </h1>
          <p className="mb-9 max-w-2xl text-base leading-[1.75] text-[#5F635D] sm:text-lg">
            Aurum Nova integra evaluación profesional, tecnología y acompañamiento
            para convertir objetivos de salud y bienestar en procesos organizados,
            responsables y medibles.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href={whatsappLink(HERO_WHATSAPP_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              data-tracking-source="home_hero_primary"
              className="aurum-button-primary"
            >
              <MessageCircle className="h-4 w-4" />
              Coordinar evaluación
            </a>
            <Link
              href="/nuestro-enfoque"
              className="aurum-button-secondary"
            >
              Conocer nuestro enfoque
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {hasPhoto && (
        <div className="relative mx-auto w-full max-w-[36rem] lg:mr-0">
          <div className="absolute -inset-3 rounded-[2.25rem] border border-[#B99B55]/20" aria-hidden="true" />
          <EditorialMediaSlot
            category="home-hero"
            className="rounded-[2rem] shadow-[0_45px_100px_-55px_rgba(21,23,20,0.6)]"
          />
          <div className="aurum-surface absolute -left-5 top-10 hidden rounded-2xl p-4 sm:block lg:-left-10">
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#6F581F]">Protocolo</p>
            <p className="mt-2 flex items-center gap-2 text-sm font-semibold text-[#151714]"><Check className="h-4 w-4 text-[#617866]" /> Evaluación primero</p>
          </div>
          <div className="aurum-surface absolute -bottom-5 right-3 max-w-[15rem] rounded-2xl p-4 sm:right-6">
            <div className="flex items-center gap-3"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#354438] text-white"><ShieldCheck className="h-4 w-4" /></span><div><p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#7A766E]">Continuidad</p><p className="mt-1 text-sm font-semibold text-[#151714]">Seguimiento organizado</p></div></div>
          </div>
        </div>
        )}
      </div>
    </section>
  );
}
