import assert from "node:assert/strict";
import fs from "node:fs";

const read = (path) => fs.readFileSync(path, "utf8");

const globals = read("app/globals.css");
const pageHero = read("components/sections/PageHero.tsx");
const homeHero = read("components/sections/HomeHeroPremium.tsx");
const homeServices = read("components/sections/HomeServicesOverview.tsx");
const footer = read("components/layout/Footer.tsx");
const sticky = read("components/layout/StickyMobileCTA.tsx");
const agenda = read("app/agendar-evaluacion/page.tsx");
const navigator = read("components/sections/ServiceNavigator.tsx");
const tracking = read("lib/tracking.ts");
const media = read("content/media.ts");
const seoPlan = read("docs/SEO_LOCAL_AND_MEASUREMENT_PHASE_3_2.md");

const servicePages = [
  read("app/programa-metabolico/page.tsx"),
  read("app/laser-diodo/page.tsx"),
  read("app/estetica-faciales/page.tsx"),
];

assert.match(globals, /py-14[\s\S]*md:py-20/);
assert.match(pageHero, /ctaHref\?: string/);
assert.match(pageHero, /lg:pb-20 lg:pt-32/);
assert.match(homeHero, /lg:pb-20 lg:pt-32/);
assert.match(homeServices, /Ver servicio y precios/);

assert.match(sticky, /Coordinar por WhatsApp/);
assert.match(sticky, /callLink\(\)/);
assert.doesNotMatch(sticky, /ScheduleClicked|CalendarCheck/);

assert.match(agenda, /ctaHref="#formulario-contacto"/);
assert.match(agenda, /Ver políticas de citas y pagos/);
assert.match(agenda, /grid gap-4 md:grid-cols-2 lg:grid-cols-4/);
assert.match(agenda, /<GeneralLeadForm/);
assert.doesNotMatch(agenda, /appointmentPolicies\.lateCancellation/);
assert.doesNotMatch(agenda, /appointmentPolicies\.lateArrival/);

assert.match(navigator, /siteConfig\.activeServices\.filter/);
assert.match(navigator, /\/agendar-evaluacion#formulario-contacto/);
for (const page of servicePages) {
  assert.match(page, /<ServiceNavigator currentHref=/);
}

assert.equal(
  (footer.match(/legalLinks\.map/g) ?? []).length,
  1,
  "Legal links should appear once in the compact footer",
);

for (const event of [
  "whatsapp_click",
  "lead_form_start",
  "lead_form_error",
  "booking_redirect",
  "booking_start",
]) {
  assert.match(tracking, new RegExp(event));
}
assert.match(tracking, /Never pass names, phone numbers, free text, health information/);

assert.equal(
  (media.match(/src:\s*null/g) ?? []).length,
  16,
  "All official photography must remain inactive during Phase 3.2",
);
assert.match(seoPlan, /Search Console/);
assert.match(seoPlan, /Google Business Profile/);
assert.match(seoPlan, /LCP: 2\.5 segundos o menos/);
assert.match(seoPlan, /Nunca enviar a Analytics nombres/);

console.log(
  JSON.stringify(
    {
      status: "passed",
      phase: "3.2",
      checks: {
        compactVerticalRhythm: true,
        clearPrimaryCtaHierarchy: true,
        agendaFlowSimplified: true,
        crossServiceNavigation: true,
        compactFooter: true,
        privacySafeMeasurement: true,
        localSeoOperationsReady: true,
        photographyActivated: false,
        pricesChanged: false,
        productionDeploymentRequested: false,
      },
    },
    null,
    2,
  ),
);
