import Link from "next/link";
import { ArrowRight, Award, HeartPulse, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/content/site";
import EditorialMediaSlot from "@/components/media/EditorialMediaSlot";
import { hasApprovedMedia } from "@/content/media";
import CredentialsCard from "@/components/sections/CredentialsCard";

export default function TeamSection() {
  return (
    <section className="bg-[#F8F7F3] px-4 py-16 sm:px-6 md:py-20 lg:px-8">
      <div className="container-max">
        <div className="mb-10 max-w-3xl">
          <span className="aurum-eyebrow mb-4">
            Equipo y experiencia
          </span>
          <h2 className="mb-5 font-serif text-4xl font-medium leading-[1.02] tracking-[-0.03em] text-[#151714] sm:text-5xl lg:text-6xl">
            Atención profesional con claridad antes, durante y después.
          </h2>
          <p className="text-base leading-relaxed text-[#68645D] sm:text-lg">
            El equipo confirmado de Aurum Nova une criterio clínico, enfermería,
            estética y una cultura de acompañamiento ordenado.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-2">
          {siteConfig.teamMembers.map((member, index) => {
            const photo = index === 0 ? "team-andres" : "team-jenisha";
            const hasPhoto = hasApprovedMedia(photo);
            return (
              <div key={member.name} className={`aurum-card-hover aurum-surface grid gap-4 rounded-3xl p-4 ${hasPhoto ? "sm:grid-cols-[0.82fr_1.18fr]" : ""}`}>
                <EditorialMediaSlot category={photo} />
                <CredentialsCard {...member} />
              </div>
            );
          })}
        </div>

        <div className="mt-5 grid gap-4 lg:grid-cols-3">
          {[
            {
              icon: ShieldCheck,
              title: "Seguridad primero",
              text: "Revisamos elegibilidad, contraindicaciones y expectativas antes de recomendar.",
            },
            {
              icon: HeartPulse,
              title: "Acompañamiento humano",
              text: "La comunicación busca que entiendas qué ocurre y qué sigue en cada etapa.",
            },
            {
              icon: Award,
              title: "Proceso organizado",
              text: "Cada servicio se orienta con preparación, seguimiento y criterios responsables.",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className="aurum-card-hover aurum-surface rounded-2xl p-5"
              >
                <Icon className="h-5 w-5 text-[#B99B55]" aria-hidden="true" />
                <h3 className="mt-4 text-base font-semibold text-[#171717]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#68645D]">{item.text}</p>
              </article>
            );
          })}
        </div>
        <div className="mt-7 flex justify-end">
          <Link
            href="/equipo"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#526757] transition-colors hover:text-[#171717]"
          >
            Conocer equipo y credenciales
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
