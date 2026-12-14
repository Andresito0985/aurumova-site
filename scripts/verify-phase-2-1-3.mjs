import { chromium } from "playwright";

const baseUrl = process.env.BASE_URL ?? "http://localhost:3001";
const routes = [
  "/equipo",
  "/agendar-evaluacion",
  "/laser-diodo",
  "/preguntas-frecuentes",
  "/terminos",
];
const viewports = [
  { width: 360, height: 740 },
  { width: 390, height: 844 },
  { width: 768, height: 1024 },
  { width: 1024, height: 768 },
  { width: 1366, height: 900 },
  { width: 1440, height: 960 },
];

const requiredCopy = {
  "/equipo": [
    "PA-C · Licencia PR 1587",
    "Physician Assistant certificado y licenciado en Puerto Rico",
    "RN, BSN",
    "Credenciales claras. Alcances responsables.",
  ],
  "/agendar-evaluacion": [
    "Depósito para separar cita: $25",
    "La cita queda reservada después de confirmar disponibilidad",
    "Antes de pagar, el equipo comunica por escrito",
  ],
  "/laser-diodo": [
    "Depósito para separar cita: $25",
    "Antes de adquirir un paquete, solicita por escrito",
  ],
  "/preguntas-frecuentes": [
    "¿Cómo se manejan cambios, cancelaciones o reembolsos?",
    "¿Qué debo confirmar antes de comprar un paquete?",
  ],
  "/terminos": [
    "Evaluación y alcance profesional",
    "Citas y depósito",
    "Paquetes de Láser Diodo",
    "Privacidad en el primer contacto",
  ],
};

const forbiddenPublicCopy = [
  /\bmédico supervisor\b/i,
  /\bcontrato oficial\b/i,
  /\bpendiente de contrato\b/i,
  /\bP[0-2]\b/,
  /\b(?:4:5|3:2|16:9)\b/,
  /team-andres|team-jenisha|laser-secondary/i,
];

const failures = [];
const browser = await chromium.launch();

for (const viewport of viewports) {
  const context = await browser.newContext({ viewport, reducedMotion: "reduce" });

  for (const route of routes) {
    const page = await context.newPage();
    const consoleErrors = [];
    const pageErrors = [];

    page.on("console", (message) => {
      if (message.type() === "error") consoleErrors.push(message.text());
    });
    page.on("pageerror", (error) => pageErrors.push(error.message));

    const response = await page.goto(`${baseUrl}${route}`, {
      waitUntil: "domcontentloaded",
      timeout: 30_000,
    });
    await page.waitForTimeout(350);

    const result = await page.evaluate(() => {
      const root = document.documentElement;
      return {
        bodyText: document.body.innerText || "",
        overflow: root.scrollWidth > root.clientWidth + 1,
        scrollWidth: root.scrollWidth,
        clientWidth: root.clientWidth,
        h1Count: document.querySelectorAll("h1").length,
        hasOverlay: Boolean(
          document.querySelector(
            "[data-nextjs-dialog], .vite-error-overlay, #webpack-dev-server-client-overlay",
          ),
        ),
      };
    });

    if (!response?.ok()) {
      failures.push(
        `${route} @ ${viewport.width}: status ${response?.status() ?? "sin respuesta"}`,
      );
    }
    if (result.overflow) {
      failures.push(
        `${route} @ ${viewport.width}: overflow ${result.scrollWidth}/${result.clientWidth}`,
      );
    }
    if (result.h1Count !== 1) {
      failures.push(`${route} @ ${viewport.width}: ${result.h1Count} elementos h1`);
    }
    if (result.hasOverlay) {
      failures.push(`${route} @ ${viewport.width}: error overlay visible`);
    }
    if (consoleErrors.length) {
      failures.push(`${route} @ ${viewport.width}: ${consoleErrors.join(" | ")}`);
    }
    if (pageErrors.length) {
      failures.push(`${route} @ ${viewport.width}: ${pageErrors.join(" | ")}`);
    }

    for (const phrase of requiredCopy[route]) {
      if (!result.bodyText.includes(phrase)) {
        failures.push(`${route} @ ${viewport.width}: falta "${phrase}"`);
      }
    }
    for (const pattern of forbiddenPublicCopy) {
      if (pattern.test(result.bodyText)) {
        failures.push(`${route} @ ${viewport.width}: texto interno visible ${pattern}`);
      }
    }

    await page.close();
  }

  await context.close();
}

await browser.close();

if (failures.length) {
  console.error(JSON.stringify({ baseUrl, failures }, null, 2));
  process.exit(1);
}

console.log(
  JSON.stringify(
    {
      baseUrl,
      routes,
      viewports: viewports.map(({ width }) => width),
      checks: routes.length * viewports.length,
      status: "passed",
    },
    null,
    2,
  ),
);
