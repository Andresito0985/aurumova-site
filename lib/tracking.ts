// Privacy-safe client-side conversion tracking.
// Never pass names, phone numbers, free text, health information, or WhatsApp
// message contents to this module.

import { track as trackVercelEvent } from "@vercel/analytics";

type EventValue = string | number | boolean;
type EventParams = Record<string, EventValue>;
const EVENT_DEDUPE_WINDOW_MS = 250;
const recentEvents = new Map<string, number>();

declare global {
  interface Window {
    gtag?: (command: string, eventName: string, params?: EventParams) => void;
    fbq?: (command: string, eventName: string, params?: EventParams) => void;
    dataLayer?: unknown[];
  }
}

export function trackEvent(eventName: string, params?: EventParams) {
  if (typeof window === "undefined") return;

  const now = Date.now();
  const previous = recentEvents.get(eventName);
  if (previous && now - previous < EVENT_DEDUPE_WINDOW_MS) return;
  recentEvents.set(eventName, now);

  try {
    trackVercelEvent(eventName, params);
    if (typeof window.gtag === "function") {
      window.gtag("event", eventName, params);
    }
    if (typeof window.fbq === "function") {
      window.fbq("trackCustom", eventName, params);
    }
  } catch {
    // Never let tracking errors break the UI.
  }
}

export function trackWhatsAppClick(source?: string) {
  trackEvent("whatsapp_click", source ? { source } : undefined);
}

export function trackFormStarted(form: string, source: string) {
  trackEvent("lead_form_start", { form, source });
}

export function trackFormValidationError(
  form: string,
  source: string,
  fields: string
) {
  trackEvent("lead_form_error", { form, source, fields });
}

export function trackLeadSubmitted(
  form: string,
  source = "unspecified",
  service = "unspecified"
) {
  trackEvent("booking_redirect", { form, source, service });

  try {
    window.fbq?.("track", "Lead", {
      content_name: service,
      content_category: form,
    });
  } catch {
    // Never let optional vendor tracking break the booking flow.
  }
}

export function trackQuizStarted() {
  trackEvent("QuizStarted");
}

export function trackQuizCompleted(result?: string) {
  trackEvent("QuizCompleted", result ? { result } : undefined);
}

export function trackAppointmentClick(source?: string) {
  trackEvent("booking_start", source ? { source } : undefined);
}

export function trackServiceViewed(service: string) {
  trackEvent("service_view", { service });
}

export function trackCalculatorUsed(name: string) {
  trackEvent("CalculatorUsed", { name });
}
