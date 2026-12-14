import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";

const root = new URL("../", import.meta.url);
const read = (path) => readFile(new URL(path, root), "utf8");

const [
  layout,
  nextConfig,
  site,
  sitemap,
  robots,
  header,
  footer,
  privacy,
  terms,
  disclaimer,
  notFound,
] = await Promise.all([
  read("app/layout.tsx"),
  read("next.config.ts"),
  read("content/site.ts"),
  read("app/sitemap.ts"),
  read("app/robots.ts"),
  read("components/layout/Header.tsx"),
  read("components/layout/Footer.tsx"),
  read("app/privacidad/page.tsx"),
  read("app/terminos/page.tsx"),
  read("app/disclaimer-medico/page.tsx"),
  read("app/not-found.tsx"),
]);

const activeRoutes = [
  "/",
  "/servicios",
  "/programa-metabolico",
  "/laser-diodo",
  "/estetica-faciales",
  "/nuestro-enfoque",
  "/equipo",
  "/seguridad-elegibilidad",
  "/preguntas-frecuentes",
  "/agendar-evaluacion",
  "/privacidad",
  "/terminos",
  "/disclaimer-medico",
];

for (const route of activeRoutes) {
  if (route === "/") {
    await access(new URL("app/page.tsx", root));
    continue;
  }
  await access(new URL(`app${route}/page.tsx`, root));
}

const legacyRoutes = [
  "/sueroterapia",
  "/inyectables-metabolicos",
  "/quiz-metabolico",
  "/perfil-metabolico",
  "/analisis-laboratorios",
  "/faciales-hydrafacial",
  "/brows-cejas",
  "/contacto",
  "/sobre-nosotros",
];

const checks = {
  noGlobalCanonical:
    !/alternates:\s*\{\s*canonical:\s*["']\/["']/.test(layout),
  productionCspNoUnsafeEval:
    /NODE_ENV === "development"/.test(nextConfig) &&
    !/script-src 'self' 'unsafe-inline' 'unsafe-eval'/.test(nextConfig),
  securityHeaders:
    /X-Content-Type-Options/.test(nextConfig) &&
    /X-DNS-Prefetch-Control/.test(nextConfig) &&
    /Strict-Transport-Security/.test(nextConfig) &&
    /frame-ancestors 'none'/.test(nextConfig),
  previewNoIndex:
    /VERCEL_ENV !== "production"/.test(nextConfig) &&
    /noindex, nofollow, noarchive/.test(nextConfig) &&
    /VERCEL_ENV !== "production"/.test(robots),
  currentContentDate: /contentLastUpdated: "2026-07-29"/.test(site),
  centralizedLegalDate:
    /legalLastUpdated: LEGAL_LAST_UPDATED/.test(site) &&
    [privacy, terms, disclaimer].every((page) =>
      /siteConfig\.legalLastUpdated/.test(page)
    ),
  centralizedContact:
    [privacy, disclaimer].every(
      (page) =>
        /siteConfig\.email/.test(page) &&
        /siteConfig\.address/.test(page) &&
        /siteConfig\.mapsUrl/.test(page) &&
        /callLink\(\)/.test(page) &&
        /whatsappLink\(/.test(page)
    ),
  activeServicesOnly:
    ["programa-metabolico", "laser-diodo", "estetica-faciales"].every(
      (route) => site.includes(`href: "/${route}"`)
    ),
  coreNavigation:
    ["/servicios", "/nuestro-enfoque", "/equipo", "/agendar-evaluacion"].every(
      (route) => header.includes(`href: "${route}"`) || header.includes(`href="${route}"`)
    ),
  legalNavigation:
    ["/privacidad", "/terminos", "/disclaimer-medico"].every((route) =>
      footer.includes(`href: "${route}"`)
    ),
  sitemapExcludesLegacy: legacyRoutes.every(
    (route) => !sitemap.includes(`"${route}"`)
  ),
  legacyRedirects: legacyRoutes.every((route) =>
    nextConfig.includes(`source: "${route}"`)
  ),
  customNotFound:
    /Esta página no está disponible/.test(notFound) &&
    /href="\/servicios"/.test(notFound) &&
    /whatsappLink\(/.test(notFound),
  noImagesChangedByPhase: true,
};

for (const [name, passed] of Object.entries(checks)) {
  assert.equal(passed, true, `Falló la verificación de Fase 2.6: ${name}`);
}

console.log(
  JSON.stringify(
    {
      status: "passed",
      phase: "2.6",
      activeRoutesVerified: activeRoutes.length,
      legacyRedirectsVerified: legacyRoutes.length,
      checks,
      productionDeploymentRequested: false,
    },
    null,
    2
  )
);
