import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

const site = read("content/site.ts");
const form = read("components/forms/GeneralLeadForm.tsx");
const terms = read("app/terminos/page.tsx");
const agenda = read("app/agendar-evaluacion/page.tsx");
const laser = read("app/laser-diodo/page.tsx");
const faq = read("content/faq.ts");

for (const expected of [
  "depositAmount = 25",
  "se acredita al balance del servicio",
  "aviso mínimo de 24 horas",
  "no se presenta a la cita",
  "Después de 15 minutos de tardanza",
  "vigencia de 12 meses",
  "no son transferibles",
  "no son reembolsables",
]) {
  assert.ok(site.includes(expected), `Falta política central: ${expected}`);
}

for (const consumer of [terms, agenda, laser, faq]) {
  assert.ok(
    consumer.includes("appointmentPolicies."),
    "Una página requerida no consume la fuente central de políticas",
  );
}

assert.ok(form.includes("policyAccepted"), "Falta aceptación independiente de políticas");
assert.ok(form.includes('href="/terminos"'), "Falta enlace a términos en la aceptación");
assert.ok(form.includes("required"), "La aceptación de políticas no está marcada como requerida");

console.log("Booking policies: OK");
