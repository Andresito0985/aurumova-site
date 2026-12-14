import {
  activeServices,
  appointmentPolicies,
  depositLabel,
  getServicePriceLine,
} from "./site";

export interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

export const faqCategories = [
  "Evaluación",
  "Servicios",
  "Seguridad",
  "Citas",
  "WhatsApp",
  "Precios",
  "Ubicación",
];

const initialPricesSummary = activeServices
  .map((service) => `${service.shortLabel} ${getServicePriceLine(service).toLowerCase()}`)
  .join(", ");

export const faqs: FAQItem[] = [
  {
    category: "Evaluación",
    question: "¿Por qué la evaluación es el primer paso?",
    answer:
      "Porque ayuda a revisar objetivos, elegibilidad, expectativas y próximos pasos antes de recomendar un servicio.",
  },
  {
    category: "Evaluación",
    question: "¿La evaluación garantiza que puedo comenzar?",
    answer:
      "No. La elegibilidad depende de tu caso, historial, servicio de interés y criterio profesional.",
  },
  {
    category: "Servicios",
    question: "¿Qué servicios están activos?",
    answer:
      "Los servicios activos son Optimización Metabólica, Láser Diodo y Facial Profundo Personalizado.",
  },
  {
    category: "Servicios",
    question: "¿Puedo combinar servicios?",
    answer:
      "Puede ser posible, pero la secuencia se orienta según evaluación, piel, tolerancia y objetivo.",
  },
  {
    category: "Seguridad",
    question: "¿Prometen resultados específicos?",
    answer:
      "No. Aurum Nova comunica procesos, seguimiento y expectativas responsables; los resultados pueden variar.",
  },
  {
    category: "Seguridad",
    question: "¿Qué hago ante una emergencia médica?",
    answer:
      "Aurum Nova no es un servicio de emergencias. Ante síntomas urgentes, llama al 911 o acude a una sala de emergencias.",
  },
  {
    category: "Citas",
    question: "¿Atienden sin cita previa?",
    answer:
      "No. La atención es exclusivamente mediante cita previa para proteger organización, privacidad y preparación.",
  },
  {
    category: "Citas",
    question: "¿Hay depósito para separar cita?",
    answer: `${depositLabel}. ${appointmentPolicies.reservation}`,
  },
  {
    category: "Citas",
    question: "¿Cómo se manejan cambios, cancelaciones o reembolsos?",
    answer: appointmentPolicies.writtenTerms,
  },
  {
    category: "Citas",
    question: "¿Qué ocurre si llego tarde?",
    answer: appointmentPolicies.lateArrival,
  },
  {
    category: "Citas",
    question: "¿Qué ocurre después de coordinar?",
    answer:
      "El equipo confirma disponibilidad, orienta preparación básica y define el próximo paso según el servicio.",
  },
  {
    category: "WhatsApp",
    question: "¿Qué debo escribir por WhatsApp?",
    answer:
      "Un mensaje general con tu servicio de interés y disponibilidad. Evita enviar diagnósticos, laboratorios, fotos íntimas o información clínica sensible en el primer contacto.",
  },
  {
    category: "WhatsApp",
    question: "¿WhatsApp sustituye una evaluación?",
    answer:
      "No. WhatsApp ayuda a coordinar y orientar; la recomendación final requiere evaluación apropiada.",
  },
  {
    category: "Precios",
    question: "¿Cuáles son los precios iniciales?",
    answer: `${initialPricesSummary}.`,
  },
  {
    category: "Precios",
    question: "¿El precio final puede variar?",
    answer:
      "Sí. El precio final depende del servicio, zona, protocolo, continuidad y evaluación individual.",
  },
  {
    category: "Precios",
    question: "¿Qué debo confirmar antes de comprar un paquete?",
    answer: appointmentPolicies.packageTerms,
  },
  {
    category: "Ubicación",
    question: "¿Dónde están ubicados?",
    answer:
      "Aurum Nova está en Infinity Health Shared Spaces, 16 Calle Ana Lens Susoni, Arecibo, Puerto Rico.",
  },
  {
    category: "Ubicación",
    question: "¿Tienen una referencia cercana?",
    answer:
      "Sí. Como referencia visual, está en la misma calle del restaurante Black Mamba.",
  },
];
