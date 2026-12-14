import Link from "next/link";
import { ArrowRight } from "lucide-react";
import FAQSection from "@/components/sections/FAQSection";

const homeFaqs = [
  {
    question: "¿Qué incluye la evaluación?",
    answer:
      "Incluye orientación inicial, revisión de objetivos, preguntas de elegibilidad y recomendación del próximo paso según el servicio de interés. La evaluación profesional define si un protocolo es apropiado.",
  },
  {
    question: "¿Todos los pacientes califican?",
    answer:
      "No. Algunos servicios requieren revisar historial, medicamentos, sensibilidad de piel, zona de tratamiento u otros criterios antes de comenzar. Si algo no aplica, el equipo lo comunica con claridad.",
  },
  {
    question: "¿Cómo coordino una cita?",
    answer:
      "Puedes escribir por WhatsApp, llamar a la clínica o usar la página de agendar evaluación. El equipo responde con disponibilidad y confirma el servicio de interés.",
  },
  {
    question: "¿Dónde están ubicados?",
    answer:
      "Aurum Nova Wellness Clinic está en Arecibo, Puerto Rico, en Infinity Health Shared Spaces. Puedes abrir la ubicación desde los enlaces de Google Maps del sitio.",
  },
  {
    question: "¿Qué sucede después de escribir por WhatsApp?",
    answer:
      "Se abrirá WhatsApp con un mensaje prellenado y general. No incluyas información clínica sensible en el mensaje inicial; el equipo te orientará sobre el próximo paso.",
  },
];

export default function HomeFAQPreview() {
  return (
    <>
      <FAQSection
        faqs={homeFaqs}
        title="Preguntas frecuentes"
        subtitle="Respuestas claras a lo que más se preguntan antes de empezar."
        variant="light"
      />
      <div className="bg-[#FAF8F4] pb-16 px-4 sm:px-6 lg:px-8 -mt-8">
        <div className="container-max flex justify-center">
          <Link
            href="/preguntas-frecuentes"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#7A5A12] hover:text-[#5E4410] transition-colors"
          >
            Ver todas las preguntas frecuentes
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </>
  );
}
