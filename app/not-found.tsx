import Link from "next/link";
import { ArrowRight, Home, MessageCircle } from "lucide-react";
import { whatsappLink } from "@/content/site";

export default function NotFound() {
  return (
    <section className="flex min-h-[75vh] items-center bg-[#FAF8F4] px-4 pb-20 pt-32 sm:px-6">
      <div className="container-max">
        <div className="mx-auto max-w-2xl rounded-3xl border border-[#E8E4DA] bg-white p-7 text-center shadow-sm sm:p-12">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A8872E]">
            Error 404
          </p>
          <h1 className="mt-4 text-3xl font-semibold text-[#1A1A1A] sm:text-4xl">
            Esta página no está disponible
          </h1>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-[#6B6B6B] sm:text-base">
            Es posible que el enlace haya cambiado. Puedes regresar al inicio,
            revisar nuestros servicios activos o escribirnos para recibir orientación.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#C9A84C] px-6 py-3 text-sm font-semibold text-[#1A1A1A] transition-colors hover:bg-[#A8872E]"
            >
              <Home className="h-4 w-4" />
              Volver al inicio
            </Link>
            <Link
              href="/servicios"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#E8E4DA] px-6 py-3 text-sm font-semibold text-[#1A1A1A] transition-colors hover:border-[#C9A84C]"
            >
              Ver servicios
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={whatsappLink("Hola, necesito orientación para encontrar información en el website de Aurum Nova.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#E8E4DA] px-6 py-3 text-sm font-semibold text-[#1A1A1A] transition-colors hover:border-[#C9A84C]"
            >
              <MessageCircle className="h-4 w-4" />
              Contactar
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
