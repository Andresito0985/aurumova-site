import assert from "node:assert/strict";
import fs from "node:fs";
import { chromium } from "playwright";

const baseUrl = process.env.BASE_URL ?? "http://127.0.0.1:3000";
const viewports = [
  { width: 360, height: 800 },
  { width: 390, height: 844 },
  { width: 768, height: 1024 },
  { width: 1024, height: 900 },
  { width: 1366, height: 900 },
  { width: 1440, height: 900 },
];

const trackingSource = fs.readFileSync("lib/tracking.ts", "utf8");
const formSource = fs.readFileSync(
  "components/forms/GeneralLeadForm.tsx",
  "utf8"
);

assert.match(trackingSource, /trackVercelEvent\(eventName, params\)/);
assert.match(trackingSource, /lead_form_start/);
assert.match(trackingSource, /lead_form_error/);
assert.match(trackingSource, /booking_redirect/);
assert.match(formSource, /trackFormStarted\("general_lead_form", pathname\)/);
assert.match(formSource, /trackFormValidationError\(/);
assert.match(
  formSource,
  /trackLeadSubmitted\("general_lead_form", pathname, form\.servicio\)/
);
assert.match(formSource, /trackWhatsAppClick\("general_lead_form"\)/);
assert.doesNotMatch(formSource, /lead-phone|form\.telefono|telefono:/);
assert.doesNotMatch(trackingSource, /nombre|telefono|diagnostico|medicamento/i);
assert.match(
  formSource,
  /window\.open\(whatsappLink\(buildMessage\(form\)\), "_blank", "noopener,noreferrer"\)/
);
assert.match(formSource, /form\.nombre\.trim\(\)/);
assert.match(formSource, /Servicio de interés: \$\{form\.servicio\}/);
assert.match(formSource, /Horario preferido: \$\{form\.horario\}/);

if (process.env.SKIP_BROWSER === "1") {
  console.log(
    JSON.stringify(
      {
        status: "static-checks-passed",
        browserChecks: "skipped",
        reason: "SKIP_BROWSER=1",
      },
      null,
      2
    )
  );
  process.exit(0);
}

const browser = await chromium.launch({ headless: true });
const report = [];

try {
  for (const viewport of viewports) {
    const page = await browser.newPage({ viewport });
    const ownErrors = [];

    page.on("console", (message) => {
      if (message.type() === "error") ownErrors.push(message.text());
    });
    page.on("pageerror", (error) => ownErrors.push(error.message));

    await page.goto(`${baseUrl}/agendar-evaluacion`, {
      waitUntil: "networkidle",
    });

    const result = await page.evaluate(() => ({
      overflow:
        document.documentElement.scrollWidth >
        document.documentElement.clientWidth,
      phoneFields: document.querySelectorAll('input[type="tel"]').length,
      formCount: document.querySelectorAll("form").length,
      submitText:
        document.querySelector('button[type="submit"]')?.textContent?.trim() ??
        "",
    }));

    assert.equal(result.overflow, false);
    assert.equal(result.phoneFields, 0);
    assert.equal(result.formCount, 1);
    assert.match(result.submitText, /Coordinar evaluación/);

    report.push({ viewport: viewport.width, ...result, ownErrors });
    await page.close();
  }

  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await page.goto(`${baseUrl}/agendar-evaluacion`, {
    waitUntil: "networkidle",
  });

  await page.getByLabel("Nombre").fill("Persona de prueba");
  await page
    .getByLabel("Servicio general de interés")
    .selectOption("Láser Diodo");
  await page.getByLabel("Horario preferido").selectOption("Tarde");
  await page.locator('input[type="checkbox"]').nth(0).check();
  await page.locator('input[type="checkbox"]').nth(1).check();

  await page.waitForFunction(() => {
    const form = document.querySelector("form");
    if (!(form instanceof HTMLFormElement)) return false;

    const name = form.querySelector("#lead-name");
    const service = form.querySelector("#lead-service");
    const time = form.querySelector("#lead-time");
    const checkboxes = Array.from(
      form.querySelectorAll('input[type="checkbox"]')
    );

    return (
      name instanceof HTMLInputElement &&
      name.value === "Persona de prueba" &&
      service instanceof HTMLSelectElement &&
      service.value === "Láser Diodo" &&
      time instanceof HTMLSelectElement &&
      time.value === "Tarde" &&
      checkboxes.length === 2 &&
      checkboxes.every((field) => field.checked)
    );
  });

  const formState = await page.locator("form").evaluate((form) => ({
    valid:
      form instanceof HTMLFormElement ? form.checkValidity() : false,
    action: form.getAttribute("action"),
    method: form.getAttribute("method"),
    checked: Array.from(
      form.querySelectorAll('input[type="checkbox"]')
    ).every((field) => field.checked),
  }));
  assert.equal(formState.valid, true);
  assert.equal(formState.checked, true);
  assert.equal(formState.action, null);
  assert.equal(formState.method, null);

  console.log(
    JSON.stringify(
      {
        status: "passed",
        viewports: report,
        conversionEventsVerifiedStatically: [
          "lead_form_start",
          "lead_form_error",
          "booking_redirect",
          "whatsapp_click",
        ],
        whatsappUrlConstructionVerifiedStatically: true,
        externalWhatsAppNavigation: "intentionally not opened",
        personalDataInAnalytics: false,
      },
      null,
      2
    )
  );
} finally {
  await browser.close();
}
