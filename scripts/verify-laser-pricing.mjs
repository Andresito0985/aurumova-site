import { chromium } from "playwright";
import { readFileSync } from "node:fs";

const baseUrl = process.env.BASE_URL ?? "http://localhost:3001";
const siteSource = readFileSync("content/site.ts", "utf8");

const money = (amount) => `$${amount.toLocaleString("en-US")}`;
const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function parseDeposit(source) {
  const match = source.match(/export const depositAmount = (\d+)/);
  if (!match) throw new Error("depositAmount not found in content/site.ts");
  return Number(match[1]);
}

function parseSingleSessions(source) {
  const block = source.match(/export const laserSingleSessions = \[([\s\S]*?)\] as const/);
  if (!block) throw new Error("laserSingleSessions not found in content/site.ts");
  return Array.from(block[1].matchAll(/\{ zone: "([^"]+)", price: (\d+) \}/g)).map((match) => ({
    zone: match[1],
    price: Number(match[2]),
  }));
}

function parsePackages(source) {
  const block = source.match(/export const laserSixSessionPackages = \[([\s\S]*?)\] as const/);
  if (!block) throw new Error("laserSixSessionPackages not found in content/site.ts");
  return Array.from(
    block[1].matchAll(
      /\{ zone: "([^"]+)", regularPrice: (\d+), packagePrice: (\d+), savings: (\d+) \}/g,
    ),
  ).map((match) => ({
    zone: match[1],
    regularPrice: Number(match[2]),
    packagePrice: Number(match[3]),
    savings: Number(match[4]),
  }));
}

const depositAmount = parseDeposit(siteSource);
const singleSessions = parseSingleSessions(siteSource);
const packages = parsePackages(siteSource);
const routes = ["/", "/servicios", "/laser-diodo", "/agendar-evaluacion", "/preguntas-frecuentes"];
const viewports = [
  { width: 360, height: 740 },
  { width: 390, height: 844 },
  { width: 768, height: 1024 },
  { width: 1024, height: 768 },
  { width: 1366, height: 900 },
  { width: 1440, height: 960 },
];

const forbiddenVisible = [
  /\$15\b/,
  /Bigote\s+\$10/i,
  /Axilas\s+\$20/i,
  /Bikini/i,
  /Full Brazilian/i,
  /Brazilian\s+\$65/i,
  /Brazilian\s+\$85/i,
  /Espalda\s+\$45/i,
  /Espalda\s+\$100/i,
  /Piernas completas\s+\$100/i,
  /Piernas completas\s+\$110/i,
  /Planes combinados/i,
  /\bP[0-2]\b/,
  /\b(?:4:5|3:2|16:9)\b/,
  /home-hero|laser-secondary|facial-secondary|metabolic-hero/i,
  /sin paciente identificable|sin cuerpos|balanzas|agujas|modelos genéricos|fotógrafo|desarrollador/i,
];

const failures = [];

if (singleSessions.length !== 17) failures.push(`Expected 17 single sessions, got ${singleSessions.length}`);
if (packages.length !== 17) failures.push(`Expected 17 packages, got ${packages.length}`);

for (const pkg of packages) {
  if (pkg.regularPrice - pkg.packagePrice !== pkg.savings) {
    failures.push(`${pkg.zone}: savings mismatch ${pkg.regularPrice} - ${pkg.packagePrice} !== ${pkg.savings}`);
  }
}

const browser = await chromium.launch();
for (const viewport of viewports) {
  const context = await browser.newContext({ viewport, reducedMotion: "reduce" });
  for (const route of routes) {
    const page = await context.newPage();
    const consoleErrors = [];
    const pageErrors = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });
    page.on("pageerror", (error) => pageErrors.push(error.message));

    const response = await page.goto(`${baseUrl}${route}`, {
      waitUntil: "domcontentloaded",
      timeout: 30000,
    });
    await page.waitForTimeout(350);

    if (!response || !response.ok()) {
      failures.push(`${route} @ ${viewport.width}: status ${response ? response.status() : "no response"}`);
    }

    const result = await page.evaluate(() => {
      const html = document.documentElement;
      const bodyText = document.body.innerText || "";
      const slots = Array.from(document.querySelectorAll("[data-media-slot]")).map((slot) => {
        const rect = slot.getBoundingClientRect();
        const pieces = Array.from(slot.querySelectorAll("span,p"))
          .map((node) => node.textContent?.trim() || "")
          .filter(Boolean);
        return {
          id: slot.getAttribute("data-media-slot"),
          priority: slot.getAttribute("data-photo-priority"),
          ratio: slot.getAttribute("data-photo-ratio"),
          text: slot.textContent || "",
          pieces,
          width: Math.round(rect.width),
          height: Math.round(rect.height),
        };
      });
      return {
        bodyText,
        overflow: html.scrollWidth > html.clientWidth + 1,
        scrollWidth: html.scrollWidth,
        clientWidth: html.clientWidth,
        height: document.body.scrollHeight,
        hasOverlay: Boolean(document.querySelector("[data-nextjs-dialog], .vite-error-overlay")),
        slots,
        singleRows: Array.from(document.querySelectorAll("[data-laser-single-zone]")).map((row) => ({
          zone: row.getAttribute("data-laser-single-zone"),
          text: row.textContent || "",
        })),
        packageRows: Array.from(document.querySelectorAll("[data-laser-package-zone]")).map((row) => ({
          zone: row.getAttribute("data-laser-package-zone"),
          text: row.textContent || "",
        })),
      };
    });

    if (result.overflow) {
      failures.push(`${route} @ ${viewport.width}: horizontal overflow ${result.scrollWidth}/${result.clientWidth}`);
    }
    if (result.hasOverlay) failures.push(`${route} @ ${viewport.width}: framework error overlay visible`);
    if (consoleErrors.length) failures.push(`${route} @ ${viewport.width}: console errors ${consoleErrors.join(" | ")}`);
    if (pageErrors.length) failures.push(`${route} @ ${viewport.width}: page errors ${pageErrors.join(" | ")}`);

    for (const pattern of forbiddenVisible) {
      if (pattern.test(result.bodyText)) failures.push(`${route} @ ${viewport.width}: forbidden visible text ${pattern}`);
    }

    for (const slot of result.slots) {
      if (!slot.id || !slot.priority || !slot.ratio) {
        failures.push(`${route} @ ${viewport.width}: missing slot data attrs`);
      }
      if (slot.width < 150 || slot.height < 120) {
        failures.push(`${route} @ ${viewport.width}: slot ${slot.id} too small ${slot.width}x${slot.height}`);
      }
      if (slot.pieces[0] !== "Fotografía oficial pendiente" || slot.pieces.length !== 3) {
        failures.push(`${route} @ ${viewport.width}: slot ${slot.id} visible copy changed`);
      }
    }

    if (route === "/laser-diodo") {
      if (!result.bodyText.includes(`Depósito para separar cita: ${money(depositAmount)}`)) {
        failures.push(`${route} @ ${viewport.width}: deposit ${money(depositAmount)} not visible`);
      }
      if (result.singleRows.length !== singleSessions.length) {
        failures.push(`${route} @ ${viewport.width}: expected ${singleSessions.length} single rows, got ${result.singleRows.length}`);
      }
      if (result.packageRows.length !== packages.length) {
        failures.push(`${route} @ ${viewport.width}: expected ${packages.length} package rows, got ${result.packageRows.length}`);
      }
      for (const item of singleSessions) {
        const row = result.singleRows.find((candidate) => candidate.zone === item.zone);
        if (!row) {
          failures.push(`${route} @ ${viewport.width}: missing single row ${item.zone}`);
          continue;
        }
        if (!new RegExp(`${escapeRegExp(item.zone)}[\\s\\S]*${escapeRegExp(money(item.price))}`).test(row.text)) {
          failures.push(`${route} @ ${viewport.width}: wrong single price for ${item.zone}`);
        }
      }
      for (const item of packages) {
        const row = result.packageRows.find((candidate) => candidate.zone === item.zone);
        if (!row) {
          failures.push(`${route} @ ${viewport.width}: missing package row ${item.zone}`);
          continue;
        }
        for (const value of [item.regularPrice, item.packagePrice, item.savings]) {
          if (!row.text.includes(money(value))) {
            failures.push(`${route} @ ${viewport.width}: package ${item.zone} missing ${money(value)}`);
          }
        }
      }
    }

    if (route === "/agendar-evaluacion" && !result.bodyText.includes(`Depósito para separar cita: ${money(depositAmount)}`)) {
      failures.push(`${route} @ ${viewport.width}: deposit ${money(depositAmount)} not visible`);
    }

    if (
      route === "/" &&
      !new RegExp(`Láser Diodo\\s+—\\s+Desde ${escapeRegExp(money(singleSessions[0].price))}`, "i").test(result.bodyText)
    ) {
      failures.push(`${route} @ ${viewport.width}: home laser starting price missing`);
    }

    if (
      route === "/servicios" &&
      !new RegExp(`Desde ${escapeRegExp(money(singleSessions[0].price))} por zona`, "i").test(result.bodyText)
    ) {
      failures.push(`${route} @ ${viewport.width}: services laser zone price missing`);
    }

    if (route === "/laser-diodo" && viewport.width === 1366) {
      console.log(`laser-diodo height @ 1366: ${result.height}px`);
    }

    await page.close();
  }
  await context.close();
}
await browser.close();

if (failures.length > 0) {
  console.error(JSON.stringify({ baseUrl, failures }, null, 2));
  process.exit(1);
}

console.log(
  JSON.stringify(
    {
      baseUrl,
      checkedRoutes: routes,
      checkedViewports: viewports.map((viewport) => viewport.width),
      singleSessions: singleSessions.length,
      packages: packages.length,
      depositAmount,
      status: "passed",
    },
    null,
    2,
  ),
);
