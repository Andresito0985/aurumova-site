"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Clock, MessageCircle, User } from "lucide-react";
import { whatsappLink } from "@/content/site";
import {
  trackFormStarted,
  trackFormValidationError,
  trackLeadSubmitted,
  trackWhatsAppClick,
} from "@/lib/tracking";

const SERVICES = [
  "Programa de Optimización Metabólica",
  "Láser Diodo",
  "Facial Profundo Personalizado",
  "No estoy seguro/a",
];

const HORARIOS = [
  "Mañana",
  "Tarde",
  "Cualquier horario disponible",
];

type FormData = {
  nombre: string;
  servicio: string;
  horario: string;
  contactConsent: boolean;
  policyAccepted: boolean;
};

const EMPTY: FormData = {
  nombre: "",
  servicio: "",
  horario: "",
  contactConsent: false,
  policyAccepted: false,
};

const inputCls = (err?: string) =>
  `w-full rounded-xl border ${err ? "border-red-400" : "border-[#3D3D3D]"} bg-[#242424] px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-[#6B6B6B] focus:border-[#C9A84C]`;

function buildMessage(form: FormData) {
  return [
    "Hola, quiero coordinar una evaluación en Aurum Nova Wellness Clinic.",
    form.nombre.trim() && `Mi nombre es ${form.nombre.trim()}.`,
    form.servicio && `Servicio de interés: ${form.servicio}.`,
    form.horario && `Horario preferido: ${form.horario}.`,
    "Entiendo que se requiere evaluación individual antes de iniciar cualquier protocolo.",
  ]
    .filter(Boolean)
    .join(" ");
}

interface Props {
  preselectedService?: string;
  heading?: string;
  subheading?: string;
}

export default function GeneralLeadForm({
  preselectedService,
  heading = "Coordina tu evaluación",
  subheading = "Comparte datos básicos de contacto. Al enviar, se abrirá WhatsApp con un mensaje general que puedes revisar antes de enviarlo.",
}: Props) {
  const pathname = usePathname();
  const started = useRef(false);
  const formRef = useRef<HTMLFormElement>(null);
  const [form, setForm] = useState<FormData>({
    ...EMPTY,
    servicio: preselectedService ?? "",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  function set<K extends keyof FormData>(key: K, value: FormData[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  }

  function validate() {
    const nextErrors: Partial<Record<keyof FormData, string>> = {};
    if (!form.nombre.trim()) nextErrors.nombre = "Requerido";
    if (!form.servicio) nextErrors.servicio = "Selecciona un servicio";
    if (!form.horario) nextErrors.horario = "Selecciona un horario";
    if (!form.contactConsent) {
      nextErrors.contactConsent = "Debes autorizar el contacto para continuar";
    }
    if (!form.policyAccepted) {
      nextErrors.policyAccepted = "Debes aceptar las políticas para continuar";
    }
    return nextErrors;
  }

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const nextErrors = validate();
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      trackFormValidationError(
        "general_lead_form",
        pathname,
        Object.keys(nextErrors).sort().join(",")
      );
      window.requestAnimationFrame(() => {
        formRef.current
          ?.querySelector<HTMLElement>('[aria-invalid="true"]')
          ?.focus();
      });
      return;
    }

    trackLeadSubmitted("general_lead_form", pathname, form.servicio);
    trackWhatsAppClick("general_lead_form");
    window.open(whatsappLink(buildMessage(form)), "_blank", "noopener,noreferrer");
    setSubmitted(true);
  }

  return (
    <section className="section-padding bg-[#1A1A1A]" id="formulario-contacto">
      <div className="container-max">
        <div className="mx-auto max-w-xl">
          <div className="mb-8 text-center">
            <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-widest text-[#C9A84C]">
              Primer paso
            </span>
            <h2
              id="lead-form-heading"
              className="mb-3 text-2xl font-semibold text-white sm:text-3xl"
            >
              {heading}
            </h2>
            <p className="text-sm leading-relaxed text-[#BDB7AA]">{subheading}</p>
          </div>

          <div className="rounded-2xl border border-[#2D2D2D] bg-[#242424] p-6 shadow-sm sm:p-8">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  role="status"
                  aria-live="polite"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  className="py-8 text-center"
                >
                  <CheckCircle2 className="mx-auto mb-4 h-12 w-12 text-[#C9A84C]" />
                  <h3 className="mb-2 text-lg font-semibold text-white">
                    WhatsApp está listo
                  </h3>
                  <p className="text-sm leading-relaxed text-[#BDB7AA]">
                    Revisa el mensaje antes de enviarlo. El equipo responderá
                    para coordinar disponibilidad y próximos pasos.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setForm({ ...EMPTY, servicio: preselectedService ?? "" });
                    }}
                    className="mt-5 text-xs font-semibold text-[#C9A84C] transition-colors hover:text-[#E2C97E]"
                  >
                    Preparar otra solicitud
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  ref={formRef}
                  key="form"
                  onSubmit={handleSubmit}
                  onFocusCapture={() => {
                    if (started.current) return;
                    started.current = true;
                    trackFormStarted("general_lead_form", pathname);
                  }}
                  noValidate
                  aria-labelledby="lead-form-heading"
                  className="space-y-4"
                >
                  {Object.values(errors).some(Boolean) && (
                    <div
                      role="alert"
                      className="rounded-xl border border-red-400/60 bg-red-950/30 px-4 py-3 text-sm text-red-100"
                    >
                      Revisa los campos señalados antes de continuar.
                    </div>
                  )}
                  <div>
                    <label
                      htmlFor="lead-name"
                      className="mb-1.5 block text-xs font-semibold text-[#D8D2C5]"
                    >
                      Nombre <span className="text-[#C9A84C]">*</span>
                    </label>
                    <div className="relative">
                      <User className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9A9A9A]" />
                      <input
                        id="lead-name"
                        name="nombre"
                        type="text"
                        required
                        autoComplete="name"
                        value={form.nombre}
                        aria-invalid={Boolean(errors.nombre)}
                        aria-describedby={errors.nombre ? "lead-name-error" : undefined}
                        onChange={(event) => set("nombre", event.target.value)}
                        className={`${inputCls(errors.nombre)} pl-9`}
                        placeholder="Tu nombre"
                      />
                    </div>
                    {errors.nombre && (
                      <p id="lead-name-error" className="mt-1 text-[11px] text-red-300">
                        {errors.nombre}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="lead-service"
                      className="mb-1.5 block text-xs font-semibold text-[#D8D2C5]"
                    >
                      Servicio general de interés <span className="text-[#C9A84C]">*</span>
                    </label>
                    <select
                      id="lead-service"
                      name="servicio"
                      required
                      value={form.servicio}
                      aria-invalid={Boolean(errors.servicio)}
                      aria-describedby={errors.servicio ? "lead-service-error" : undefined}
                      onChange={(event) => set("servicio", event.target.value)}
                      className={`${inputCls(errors.servicio)} appearance-none`}
                    >
                      <option value="">Selecciona un servicio</option>
                      {SERVICES.map((service) => (
                        <option key={service} value={service}>
                          {service}
                        </option>
                      ))}
                    </select>
                    {errors.servicio && (
                      <p id="lead-service-error" className="mt-1 text-[11px] text-red-300">
                        {errors.servicio}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="lead-time"
                      className="mb-1.5 block text-xs font-semibold text-[#D8D2C5]"
                    >
                      Horario preferido <span className="text-[#C9A84C]">*</span>
                    </label>
                    <div className="relative">
                      <Clock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9A9A9A]" />
                      <select
                        id="lead-time"
                        name="horario"
                        required
                        value={form.horario}
                        aria-invalid={Boolean(errors.horario)}
                        aria-describedby={errors.horario ? "lead-time-error" : undefined}
                        onChange={(event) => set("horario", event.target.value)}
                        className={`${inputCls(errors.horario)} appearance-none pl-9`}
                      >
                        <option value="">Selecciona un horario</option>
                        {HORARIOS.map((horario) => (
                          <option key={horario} value={horario}>
                            {horario}
                          </option>
                        ))}
                      </select>
                    </div>
                    {errors.horario && (
                      <p id="lead-time-error" className="mt-1 text-[11px] text-red-300">
                        {errors.horario}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="flex cursor-pointer items-start gap-3">
                      <input
                        id="lead-contact-consent"
                        name="contactConsent"
                        type="checkbox"
                        required
                        checked={form.contactConsent}
                        aria-invalid={Boolean(errors.contactConsent)}
                        aria-describedby={
                          errors.contactConsent ? "lead-contact-consent-error" : undefined
                        }
                        onChange={(event) => set("contactConsent", event.target.checked)}
                        className="mt-1 h-4 w-4 shrink-0 accent-[#C9A84C]"
                      />
                      <span
                        className={`text-xs leading-relaxed ${
                          errors.contactConsent ? "text-red-300" : "text-[#BDB7AA]"
                        }`}
                      >
                        Autorizo a Aurum Nova Wellness Clinic a contactarme por
                        llamada, mensaje de texto o WhatsApp sobre mi solicitud.
                        Entiendo que esto no sustituye una evaluación profesional.{" "}
                        <span className="text-[#C9A84C]">*</span>
                      </span>
                    </label>
                    {errors.contactConsent && (
                      <p
                        id="lead-contact-consent-error"
                        className="ml-7 mt-1 text-[11px] text-red-300"
                      >
                        {errors.contactConsent}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="flex cursor-pointer items-start gap-3">
                      <input
                        id="lead-policy-accepted"
                        name="policyAccepted"
                        type="checkbox"
                        required
                        checked={form.policyAccepted}
                        aria-invalid={Boolean(errors.policyAccepted)}
                        aria-describedby={
                          errors.policyAccepted ? "lead-policy-accepted-error" : undefined
                        }
                        onChange={(event) => set("policyAccepted", event.target.checked)}
                        className="mt-1 h-4 w-4 shrink-0 accent-[#C9A84C]"
                      />
                      <span
                        className={`text-xs leading-relaxed ${
                          errors.policyAccepted ? "text-red-300" : "text-[#BDB7AA]"
                        }`}
                      >
                        Acepto que el depósito de $25 se acredita al servicio;
                        los cambios requieren 24 horas de aviso; las
                        cancelaciones tardías y ausencias conllevan la pérdida
                        del depósito; y una tardanza mayor de 15 minutos puede
                        requerir reducir o reprogramar la cita. He leído los{" "}
                        <Link
                          href="/terminos"
                          target="_blank"
                          className="font-semibold text-[#C9A84C] underline underline-offset-2 hover:text-[#E2C97E]"
                        >
                          términos completos
                        </Link>
                        . <span className="text-[#C9A84C]">*</span>
                      </span>
                    </label>
                    {errors.policyAccepted && (
                      <p
                        id="lead-policy-accepted-error"
                        className="ml-7 mt-1 text-[11px] text-red-300"
                      >
                        {errors.policyAccepted}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="mt-1 flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#C9A84C] px-6 py-3 text-sm font-semibold text-[#1A1A1A] transition-colors hover:bg-[#A8872E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A84C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#242424]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Coordinar evaluación
                    <ArrowRight className="h-4 w-4" />
                  </button>

                  <p className="text-center text-[10px] leading-relaxed text-[#9A9A9A]">
                    Se abrirá WhatsApp. No incluyas diagnósticos, medicamentos ni
                    información clínica sensible en el mensaje inicial.
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
