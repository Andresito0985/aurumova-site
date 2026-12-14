import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const root = new URL("../", import.meta.url);

async function source(path) {
  return readFile(new URL(path, root), "utf8");
}

const [layout, header, form] = await Promise.all([
  source("app/layout.tsx"),
  source("components/layout/Header.tsx"),
  source("components/forms/GeneralLeadForm.tsx"),
]);

const checks = {
  skipLink: /href="#contenido-principal"/.test(layout),
  mainTarget:
    /id="contenido-principal"/.test(layout) && /tabIndex=\{-1\}/.test(layout),
  currentPage: /aria-current=/.test(header) && /"page"/.test(header),
  mobileMenuControl:
    /aria-controls="menu-movil"/.test(header) &&
    /id="menu-movil"/.test(header) &&
    /aria-modal="true"/.test(header),
  keyboardEscape: /event\.key === "Escape"/.test(header),
  keyboardTrap:
    /event\.key !== "Tab"/.test(header) &&
    /document\.activeElement === first/.test(header) &&
    /document\.activeElement === last/.test(header),
  formLabel: /aria-labelledby="lead-form-heading"/.test(form),
  invalidFields: /aria-invalid=/.test(form),
  describedErrors: /aria-describedby=/.test(form),
  validationAlert: /role="alert"/.test(form),
  successStatus:
    /role="status"/.test(form) && /aria-live="polite"/.test(form),
  invalidFocus:
    /querySelector<HTMLElement>\('\[aria-invalid="true"\]'\)/.test(form),
};

for (const [name, passed] of Object.entries(checks)) {
  assert.equal(passed, true, `Falta la verificación de accesibilidad: ${name}`);
}

console.log(
  JSON.stringify(
    {
      status: "passed",
      phase: "2.5",
      checks,
      imagesModified: false,
      productionDeploymentRequested: false,
    },
    null,
    2
  )
);
