import { chromium } from "@playwright/test";
import fs from "node:fs/promises";
const output = process.env.CAPTURE_DIR || "artifacts/refinement";
await fs.mkdir(output, { recursive: true });
const browser = await chromium.launch({
  args: [
    "--no-sandbox",
    "--use-gl=angle",
    "--use-angle=swiftshader",
    "--enable-unsafe-swiftshader",
  ],
});
const results = [];
for (const [width, height] of [
  [1440, 900],
  [390, 844],
]) {
  const page = await browser.newPage({
    viewport: { width, height },
    reducedMotion: "reduce",
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  for (const route of ["/", "/about", "/events", "/projects"]) {
    const response = await page.goto(
      (process.env.CHECK_ORIGIN || "http://localhost:8788") + route,
    );
    await page.locator("h1").waitFor();
    await page.waitForTimeout(route === "/" ? 600 : 100);
    results.push({
      route,
      width,
      status: response.status(),
      overflow: await page.evaluate(
        () => document.documentElement.scrollWidth > innerWidth,
      ),
    });
    await page.screenshot({
      path: `${output}/production-${route === "/" ? "home" : route.slice(1)}-${width}.png`,
      fullPage: true,
    });
  }
  await page.goto(process.env.CHECK_ORIGIN || "http://localhost:8788");
  await page.getByRole("button", { name: "Open terminal" }).click();
  await page
    .getByLabel("Terminal message")
    .fill("Why does my code never compile?");
  await page.getByLabel("Terminal message").press("Enter");
  await page.locator(".assistant").filter({ hasText: "Bold of you" }).waitFor();
  await page.getByLabel("Terminal message").waitFor({ state: "visible" });
  await page.screenshot({ path: `${output}/terminal-${width}.png` });
  results.push({
    width,
    terminalFallback: true,
    inputReady: await page.getByLabel("Terminal message").isEnabled(),
    errors,
  });
  await page.close();
}
await fs.writeFile(
  `${output}/production-check.json`,
  JSON.stringify(results, null, 2),
);
console.log(results);
await browser.close();
