import type { Metadata } from "next";
import Link from "next/link";
import { defaultShareImages } from "@/lib/seo";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { callLink, siteConfig, siteUrl, whatsappLink } from "@/content/site";

export const metadata: Metadata = {
  title: "Aviso médico y legal",
  description:
    "Aviso médico y legal de Aurum Nova Wellness Clinic sobre uso educativo del sitio, evaluación individual, servicios activos, láser y emergencias.",

  alternates: { canonical: siteUrl("/disclaimer-medico") },
  openGraph: {
    images: defaultShareImages,
    title: "Aviso médico y legal | Aurum Nova",
    description: "Uso educativo del sitio, evaluación individual, servicios activos, láser y emergencias.",
    url: siteUrl("/disclaimer-medico"),
    siteName: siteConfig.name,
    locale: siteConfig.ogLocale,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aviso médico y legal | Aurum Nova",
    description: "Uso educativo del sitio, evaluación individual, servicios activos, láser y emergencias.",
  },
  robots: { index: false, follow: false },
};

const sections = [
  {
    num: "1",
    title: "Propósito educativo del sitio web",
    body: "El sitio web de Aurum Nova Wellness Clinic tiene propósito informativo y educativo exclusivamente. La información aquí presentada no constituye consejo médico, diagnóstico clínico, prescripción de medicamentos ni recomendación de tratamiento para ninguna condición de salud específica. No debes tomar decisiones de salud basándote únicamente en la información de este sitio web.",
  },
  {
    num: "2",
    title: "Evaluación individual requerida",
    body: "Todos los servicios activos de Aurum Nova Wellness Clinic requieren una evaluación individual antes de comenzar. La elegibilidad y la recomendación final dependen del historial, objetivos, contraindicaciones, factores de seguridad y criterio profesional aplicable.",
    highlight: "No todos los pacientes son candidatos para todos los servicios.",
  },
  {
    num: "3",
    title: "Sin garantía de resultados",
    body: "Aurum Nova Wellness Clinic no garantiza resultados específicos de pérdida de peso, mejora estética, reducción de vello ni de ningún otro parámetro. Los resultados individuales varían y dependen de múltiples factores personales, adherencia, condiciones subyacentes y respuesta individual.",
  },
  {
    num: "4",
    title: "Servicios futuros o no confirmados operacionalmente",
    body: "Cualquier servicio no listado como prioritario en la navegación principal debe considerarse no confirmado operacionalmente para publicación. Si un servicio clínico adicional se autoriza en el futuro, requerirá evaluación profesional, revisión de riesgos y orientación individual antes de presentarse como disponible.",
  },
  {
    num: "5",
    title: "Láser diodo — depilación",
    body: "El tratamiento con láser diodo es un procedimiento de reducción de vello no deseado que requiere evaluación de elegibilidad previa. Los resultados varían según tipo de piel, color y grosor del vello, y respuesta individual. No se garantiza eliminación permanente del 100% del vello. Existen contraindicaciones (embarazo, bronceado reciente, ciertos medicamentos fotosensibilizantes, entre otras) que la evaluación identifica para cada caso.",
  },
  {
    num: "6",
    title: "Herramientas educativas y calculadoras",
    body: "Las herramientas educativas del sitio, cuando estén disponibles, tienen propósito exclusivamente orientativo. No constituyen diagnóstico médico, no determinan elegibilidad para ningún programa y no reemplazan la evaluación profesional.",
  },
  {
    num: "7",
    title: "Complemento al cuidado médico primario",
    body: "Los servicios de Aurum Nova Wellness Clinic están diseñados para complementar el cuidado médico existente del paciente, no para reemplazarlo. Los pacientes deben mantener su relación con su médico de cabecera, especialistas y demás proveedores de salud. En caso de condiciones médicas activas, consulta con tus profesionales de salud antes de iniciar cualquier programa nuevo.",
  },
  {
    num: "8",
    title: "Emergencias médicas",
    highlighted: true,
    body: "Aurum Nova Wellness Clinic no es un servicio de emergencias médicas.",
    points: [
      "Ante cualquier emergencia médica — dolor severo, dificultad para respirar, reacción alérgica grave, pérdida de conciencia, presión arterial extrema u otros síntomas urgentes — llama al 911 inmediatamente.",
      "Acude al área de emergencias del hospital más cercano.",
      "No esperes contactar a Aurum Nova ante una emergencia.",
    ],
  },
  {
    num: "9",
    title: "Preguntas sobre este aviso",
    body: "Para preguntas sobre este aviso médico, sobre los programas o para coordinar una evaluación:",
    contact: true,
  },
];

export default function DisclaimerMedicoPage() {
  return (
    <div className="min-h-screen bg-[#FAF8F4] pt-24 pb-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-[#C9A84C] hover:text-[#A8872E] font-medium mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Volver al inicio
        </Link>

        <div className="flex items-center gap-3 mb-2">
          <ShieldCheck className="w-6 h-6 text-[#C9A84C]" />
          <h1 className="text-3xl font-semibold text-[#1A1A1A]">Aviso Médico y Legal</h1>
        </div>
        <p className="text-sm text-[#9A9A9A] mb-8">
          {siteConfig.name} · Última actualización: {siteConfig.legalLastUpdated}
        </p>

        <div className="bg-white border border-[#E8E4DA] rounded-2xl p-5 mb-8">
          <p className="text-sm text-[#6B6B6B] leading-relaxed">
            Este aviso explica el alcance y las limitaciones de la información presentada en este
            sitio web, así como los requisitos clínicos aplicables a los servicios de Aurum Nova
            Wellness Clinic. Su lectura es importante para comprender correctamente nuestros
            programas y servicios.
          </p>
        </div>

        <div className="space-y-4">
          {sections.map((s) => (
            <div
              key={s.num}
              className={`rounded-2xl p-6 border ${
                s.highlighted
                  ? "bg-[#FAF8F0] border-[#C9A84C]/30"
                  : "bg-white border-[#E8E4DA]"
              }`}
            >
              <h2 className="text-base font-semibold text-[#1A1A1A] mb-3 flex items-start gap-2">
                <span className="text-[#C9A84C] font-bold shrink-0">{s.num}.</span>
                {s.title}
              </h2>
              <p className="text-sm text-[#6B6B6B] leading-relaxed mb-3">{s.body}</p>
              {s.highlight && (
                <p className="text-sm font-semibold text-[#1A1A1A] mb-3">{s.highlight}</p>
              )}
              {s.points && (
                <ul className="space-y-2 mt-3">
                  {s.points.map((pt, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-[#6B6B6B] leading-relaxed">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C9A84C] shrink-0 mt-1.5" />
                      {pt}
                    </li>
                  ))}
                </ul>
              )}
              {s.contact && (
                <div className="mt-3 bg-[#FAF8F4] border border-[#E8E4DA] rounded-xl p-4 space-y-1.5 text-sm">
                  <p className="font-semibold text-[#1A1A1A]">{siteConfig.name}</p>
                  <p className="text-[#6B6B6B]">{siteConfig.address}</p>
                  <a href={`mailto:${siteConfig.email}`} className="block text-[#C9A84C] hover:underline">
                    {siteConfig.email}
                  </a>
                  <a
                    href={whatsappLink("Hola, tengo una pregunta sobre el aviso médico de Aurum Nova.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-[#C9A84C] hover:underline"
                  >
                    WhatsApp: {siteConfig.whatsappDisplay}
                  </a>
                  <a href={callLink()} className="block text-[#C9A84C] hover:underline">
                    Llamadas: {siteConfig.callDisplay}
                  </a>
                  <a
                    href={siteConfig.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-[#C9A84C] hover:underline"
                  >
                    Ver ubicación en Google Maps
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-[#C9A84C] hover:text-[#A8872E] font-medium transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Volver al inicio
          </Link>
        </div>
      </div>
    </div>
  );
}
