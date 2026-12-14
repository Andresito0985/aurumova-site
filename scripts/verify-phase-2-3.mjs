import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

const config = read("next.config.ts");
const sitemap = read("app/sitemap.ts");
const robots = read("app/robots.ts");
const layout = read("app/layout.tsx");
const notFound = read("app/not-found.tsx");

const expectedRedirects = new Map([
  ["/evaluacion-metabolica-avanzada", "/programa-metabolico"],
  ["/resultados", "/nuestro-enfoque"],
  ["/sueroterapia", "/#servicios"],
  ["/inyectables-metabolicos", "/#servicios"],
  ["/calculadoras/:path*", "/programa-metabolico"],
]);

for (const [source, destination] of expectedRedirects) {
  assert.ok(
    config.includes(`source: "${source}", destination: "${destination}"`),
    `Falta redirect ${source} -> ${destination}`,
  );
}

for (const activePath of [
  "/programa-metabolico",
  "/laser-diodo",
  "/estetica-faciales",
]) {
  assert.ok(sitemap.includes(`"${activePath}"`), `Sitemap no incluye ${activePath}`);
}

for (const legacyPath of [
  "/evaluacion-metabolica-avanzada",
  "/resultados",
  "/sueroterapia",
  "/calculadoras",
]) {
  assert.ok(!sitemap.includes(`"${legacyPath}"`), `Sitemap incluye ruta legacy ${legacyPath}`);
}

assert.ok(robots.includes('process.env.VERCEL_ENV !== "production"'));
assert.ok(layout.includes('process.env.VERCEL_ENV === "production"'));
assert.ok(config.includes('"X-Robots-Tag"'));
assert.ok(notFound.includes("Esta página no está disponible."));

console.log("Phase 2.3 technical SEO and routing: OK");
