import assert from "node:assert/strict";
import { chromium } from "playwright";

const baseUrl = process.env.PLAYWRIGHT_BASE_URL ?? "http://127.0.0.1:3000";
const routes = [
  "/",
  "/servicios",
  "/programa-metabolico",
  "/laser-diodo",
  "/estetica-faciales",
  "/agendar-evaluacion",
  "/equipo",
];
const widths = [360, 390, 768, 1024, 1366, 1440];
const browser = await chromium.launch({ headless: true });
const results = [];

try {
  for (const width of widths) {
    const context = await browser.newContext({
      viewport: { width, height: width < 768 ? 800 : 900 },
      reducedMotion: "reduce",
    });

    for (const route of routes) {
      const page = await context.newPage();
      const errors = [];
      page.on("pageerror", (error) => errors.push(error.message));
      page.on("console", (message) => {
        if (message.type() !== "error") return;

        const text = message.text();
        const sourceUrl = message.location().url;
        const isExpectedLocalPlatformError =
          sourceUrl.includes("/_vercel/insights/") ||
          sourceUrl.includes("/_vercel/speed-insights/") ||
          text.includes("/_vercel/insights/") ||
          text.includes("/_vercel/speed-insights/") ||
          text.includes("/_next/webpack-hmr");

        if (!isExpectedLocalPlatformError) errors.push(text);
      });

      const response = await page.goto(`${baseUrl}${route}`, {
        waitUntil: "networkidle",
      });
      assert.equal(response?.status(), 200, `${route} returned ${response?.status()}`);

      const state = await page.evaluate(() => ({
        contentLength: document.body.innerText.trim().length,
        overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
        errorOverlay: Boolean(
          document.querySelector(
            '[data-nextjs-dialog], .vite-error-overlay, #webpack-dev-server-client-overlay',
          ),
        ),
        pendingPhotos: document.querySelectorAll('[data-photo-status="pending"]').length,
      }));

      assert.ok(state.contentLength > 300, `${route} rendered insufficient content`);
      assert.equal(state.overflow, false, `${route} overflows at ${width}px`);
      assert.equal(state.errorOverlay, false, `${route} shows a framework error overlay`);
      assert.equal(errors.length, 0, `${route} console errors: ${errors.join(" | ")}`);

      if (["/programa-metabolico", "/laser-diodo", "/estetica-faciales"].includes(route)) {
        await page.getByRole("heading", { name: "Compara antes de coordinar." }).waitFor();
      }

      if (route === "/agendar-evaluacion") {
        await page.locator('a[href="#formulario-contacto"]').waitFor();
        await page.locator("#formulario-contacto form").waitFor();
        assert.equal(await page.locator('input[type="tel"]').count(), 0);
      }

      results.push({ route, width, ...state });
      await page.close();
    }

    await context.close();
  }
} finally {
  await browser.close();
}

console.log(
  JSON.stringify(
    {
      status: "passed",
      phase: "3.2-browser",
      checks: results.length,
      routes: routes.length,
      viewports: widths,
      overflowFailures: results.filter((result) => result.overflow).length,
      consoleErrors: 0,
      fakePhotographyAdded: false,
    },
    null,
    2,
  ),
);
