import Image from "next/image";
import Link from "next/link";
import { AtSign, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { callLink, siteConfig, whatsappLink } from "@/content/site";

const primaryLinks = [
  { label: "Inicio", href: "/" },
  { label: "Servicios", href: "/servicios" },
  { label: "Nuestro enfoque", href: "/nuestro-enfoque" },
  { label: "Conócenos", href: "/equipo" },
  { label: "Preguntas", href: "/preguntas-frecuentes" },
  { label: "Agendar", href: "/agendar-evaluacion" },
];

const legalLinks = [
  { label: "Aviso médico", href: "/disclaimer-medico" },
  { label: "Privacidad", href: "/privacidad" },
  { label: "Términos", href: "/terminos" },
];

export default function Footer() {
  return (
    <footer className="bg-[#111111] text-white">
      <div className="container-max px-4 pb-24 pt-12 sm:px-6 lg:px-8 lg:pb-10">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-[1.25fr_0.85fr_0.85fr_1.05fr]">
          <div>
            <Image
              src="/brand/aurum-nova-logo-transparent-4096.png"
              alt="Aurum Nova"
              width={42}
              height={42}
              className="mb-3 h-10 w-10 object-contain"
            />
            <p className="text-xl font-semibold tracking-wide text-white">Aurum Nova</p>
            <p className="mt-0.5 text-xs font-medium uppercase tracking-[0.2em] text-[#C9A84C]">
              Wellness Clinic
            </p>
            <p className="mt-5 max-w-sm text-xs leading-relaxed text-[#9A9A9A]">
              Seguimiento y optimización clínica con evaluación profesional,
              tecnología y acompañamiento organizado en Arecibo.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#3D3D3D] text-[#9A9A9A] transition-colors hover:border-[#C9A84C] hover:text-[#C9A84C]"
                aria-label={`Instagram ${siteConfig.instagram}`}
              >
                <AtSign className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#3D3D3D] text-[#9A9A9A] transition-colors hover:border-[#C9A84C] hover:text-[#C9A84C]"
                aria-label="Enviar email"
              >
                <Mail className="h-4 w-4" />
              </a>
              <a
                href={whatsappLink("Hola, quiero agendar una evaluación en Aurum Nova Wellness Clinic.")}
                target="_blank"
                rel="noopener noreferrer"
                data-tracking-source="footer_social_whatsapp"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#3D3D3D] text-[#9A9A9A] transition-colors hover:border-[#C9A84C] hover:text-[#C9A84C]"
                aria-label="Escribir por WhatsApp"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h2 className="mb-4 text-xs font-semibold uppercase tracking-widest text-[#C9A84C]">
              Servicios activos
            </h2>
            <ul className="space-y-2.5">
              {siteConfig.activeServices.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-xs leading-relaxed text-[#9A9A9A] transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-4 text-xs font-semibold uppercase tracking-widest text-[#C9A84C]">
              Información
            </h2>
            <ul className="space-y-2.5">
              {primaryLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-xs leading-relaxed text-[#9A9A9A] transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-4 text-xs font-semibold uppercase tracking-widest text-[#C9A84C]">
              Contacto
            </h2>
            <ul className="space-y-3">
              <li>
                <a
                  href={whatsappLink("Hola, quiero agendar una evaluación en Aurum Nova Wellness Clinic.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-tracking-source="footer_contact_whatsapp"
                  className="flex items-start gap-3 text-xs text-[#9A9A9A] transition-colors hover:text-white"
                >
                  <MessageCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C9A84C]" />
                  WhatsApp: {siteConfig.whatsappDisplay}
                </a>
              </li>
              <li>
                <a
                  href={callLink()}
                  className="flex items-start gap-3 text-xs text-[#9A9A9A] transition-colors hover:text-white"
                >
                  <Phone className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C9A84C]" />
                  Llamadas: {siteConfig.callDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-start gap-3 break-all text-xs text-[#9A9A9A] transition-colors hover:text-white"
                >
                  <Mail className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C9A84C]" />
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-xs text-[#9A9A9A] transition-colors hover:text-white"
                >
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C9A84C]" />
                  <span>
                    {siteConfig.addressShort}
                    <span className="mt-1 block text-[#BDB7AA]">
                      {siteConfig.landmarkNote}
                    </span>
                    <span className="mt-1 block text-[#C9A84C]">Ver ubicación</span>
                  </span>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-xs text-[#9A9A9A]">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C9A84C]" />
                  <span>
                    {siteConfig.displayHours.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </span>
                </div>
              </li>
            </ul>
            <a
              href={whatsappLink("Hola, quiero coordinar una evaluación en Aurum Nova Wellness Clinic.")}
              target="_blank"
              rel="noopener noreferrer"
              data-tracking-source="footer_primary"
              className="mt-6 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-[#C9A84C] px-5 py-3 text-xs font-semibold text-[#1A1A1A] transition-colors hover:bg-[#A8872E]"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              Coordinar evaluación
            </a>
          </div>
        </div>

        <div className="mt-9 border-t border-[#242424] pt-6">
          <p className="max-w-3xl text-[10px] leading-relaxed text-[#BDB7AA]">
            Aviso médico: la información en este website es educativa y no
            constituye diagnóstico, prescripción ni consejo médico. Todos los
            servicios requieren evaluación individual según corresponda y los
            resultados pueden variar.
          </p>
          <div className="mt-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <p className="text-[10px] text-[#9A9A9A]">
              © {new Date().getFullYear()} Aurum Nova Wellness Clinic. Todos los derechos reservados.
            </p>
            <div className="flex flex-wrap gap-4">
              {legalLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-[10px] text-[#9A9A9A] transition-colors hover:text-white"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
