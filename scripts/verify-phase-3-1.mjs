import assert from "node:assert/strict";
import fs from "node:fs";

const read = (path) => fs.readFileSync(path, "utf8");

const registry = read("content/media.ts");
const mediaComponent = read("components/media/EditorialMediaSlot.tsx");
const ctaBanner = read("components/ui/CTABanner.tsx");
const leadForm = read("components/forms/GeneralLeadForm.tsx");
const photoPolicy = read("docs/brand/PHOTO_SHOT_LIST.md");
const mediaPlan = read("docs/brand/WEBSITE_MEDIA_PLAN_PHASE_3_1.md");

const requiredSlots = [
  "home-hero",
  "home-metabolic",
  "home-laser",
  "home-facial",
  "team-andres",
  "team-jenisha",
  "home-location",
  "services-metabolic",
  "services-laser",
  "services-facial",
  "metabolic-hero",
  "laser-hero",
  "laser-secondary",
  "facial-hero",
  "facial-secondary",
  "enfoque-institucional",
];

for (const slot of requiredSlots) {
  assert.match(registry, new RegExp(`"${slot}"\\s*:`), `Missing media slot: ${slot}`);
}

assert.equal(
  (registry.match(/status:\s*"pending"/g) ?? []).length,
  requiredSlots.length,
  "Every Phase 3.1 media slot must remain pending until final asset approval"
);
assert.equal(
  (registry.match(/src:\s*null/g) ?? []).length,
  requiredSlots.length,
  "No photography should be activated in Phase 3.1"
);

assert.match(mediaComponent, /from\s+"next\/image"/);
assert.match(mediaComponent, /getWebsiteMediaSlot/);
assert.match(mediaComponent, /\bfill\b/);
assert.match(mediaComponent, /sizes=\{registered\.sizes\}/);
assert.match(mediaComponent, /preload=\{Boolean\(registered\.preload\)\}/);
assert.match(mediaComponent, /data-media-slot/);
assert.match(mediaComponent, /data-photo-priority/);
assert.match(mediaComponent, /data-photo-ratio/);
assert.match(mediaComponent, /data-photo-status/);
assert.match(mediaComponent, /Fotografía oficial pendiente/);

assert.doesNotMatch(ctaBanner, /whileInView|initial=\{/);
assert.doesNotMatch(leadForm, /whileInView/);
assert.match(leadForm, /WhatsApp está listo/);

assert.match(photoPolicy, /content\/media\.ts/);
assert.match(mediaPlan, /Next\.js 16 `preload`/);
assert.match(mediaPlan, /No photography by default/);

for (const source of [registry, mediaComponent, ctaBanner, leadForm]) {
  assert.doesNotMatch(source, /images\.unsplash|pexels|pixabay/i);
}

console.log(
  JSON.stringify(
    {
      status: "passed",
      phase: "3.1",
      registeredMediaSlots: requiredSlots.length,
      checks: {
        criticalContentVisibleByDefault: true,
        centralizedMediaRegistry: true,
        nextImageReady: true,
        next16PreloadReady: true,
        responsiveSizesReady: true,
        aspectRatiosReserved: true,
        mediaPolicyDocumented: true,
        pageByPageVisualPlanReady: true,
        photographyActivated: false,
        fakePhotographyAdded: false,
        productionDeploymentRequested: false,
      },
    },
    null,
    2
  )
);
