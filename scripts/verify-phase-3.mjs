import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const root = new URL("../", import.meta.url);
const read = (path) => readFile(new URL(path, root), "utf8");

const files = {
  css: await read("app/globals.css"),
  header: await read("components/layout/Header.tsx"),
  hero: await read("components/sections/HomeHeroPremium.tsx"),
  trust: await read("components/sections/HomeTrustStrip.tsx"),
  services: await read("components/sections/HomeServicesOverview.tsx"),
  method: await read("components/sections/HomeMethodSection.tsx"),
  team: await read("components/sections/TeamSection.tsx"),
  final: await read("components/sections/HomeFinalDetails.tsx"),
  media: await read("components/media/EditorialMediaSlot.tsx"),
  pageHero: await read("components/sections/PageHero.tsx"),
  sectionHeading: await read("components/sections/SectionHeading.tsx"),
  process: await read("components/sections/ProcessSteps.tsx"),
  cta: await read("components/ui/CTABanner.tsx"),
  laser: await read("app/laser-diodo/page.tsx"),
  facial: await read("app/estetica-faciales/page.tsx"),
  site: await read("content/site.ts"),
};

const checks = {
  designTokens:
    files.css.includes("--aurum-moss") &&
    files.css.includes(".aurum-surface") &&
    files.css.includes(".aurum-tech-grid"),
  reducedMotion: files.css.includes("prefers-reduced-motion: reduce"),
  floatingHeader:
    files.header.includes("backdrop-blur-xl") &&
    files.header.includes("rounded-2xl"),
  technologyHero:
    files.hero.includes("aurum-tech-grid") &&
    files.hero.includes("Seguimiento organizado"),
  editorialSlotsPreserved:
    files.media.includes("data-media-slot") &&
    files.media.includes("Fotografía oficial pendiente"),
  technologySurfaces:
    files.trust.includes("Estándar de atención") &&
    files.services.includes("lg:grid-cols-12") &&
    files.method.includes("bg-[#1A1E1B]"),
  globalComponents:
    files.pageHero.includes("aurum-tech-grid") &&
    files.sectionHeading.includes("font-serif") &&
    files.process.includes("aurum-card-hover") &&
    files.cta.includes("aurum-tech-grid"),
  serviceHeroes:
    files.laser.includes("aurum-button-primary") &&
    files.facial.includes("aurum-button-primary"),
  officialServicesPreserved:
    ["/programa-metabolico", "/laser-diodo", "/estetica-faciales"].every((route) =>
      files.site.includes(`href: "${route}"`),
    ),
  pricesPreserved:
    files.site.includes("depositAmount = 25") &&
    files.site.includes('{ zone: "Piernas completas", price: 199 }') &&
    files.site.includes('{ zone: "Brazilian", price: 60 }'),
  noFakePhotographyAdded: !Object.values(files).some((source) =>
    /images\.unsplash\.com|pexels\.com|pixabay\.com/.test(source),
  ),
};

for (const [name, passed] of Object.entries(checks)) {
  assert.equal(passed, true, `Falló la verificación de Fase 3: ${name}`);
}

console.log(JSON.stringify({ status: "passed", phase: "3.0", checks, productionDeploymentRequested: false }, null, 2));
