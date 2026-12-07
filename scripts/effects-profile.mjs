import { chromium } from "@playwright/test";
import fs from "node:fs/promises";
const output = "artifacts/original-effects";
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
for (const [width, height, touch] of [
  [1440, 900, false],
  [390, 844, true],
]) {
  const page = await browser.newPage({
    viewport: { width, height },
    hasTouch: touch,
    isMobile: touch,
  });
  await page.addInitScript(() => sessionStorage.setItem("dcoder-boot", "1"));
  await page.goto("http://localhost:5173");
  await page.locator(".computer canvas").waitFor();
  await page.waitForTimeout(1800);
  const frames = await page.evaluate(async (touch) => {
    const samples = [];
    const node = document.querySelector(".computer");
    const bounds = node.getBoundingClientRect();
    await new Promise((resolve) => {
      const start = performance.now();
      let last = start;
      const frame = (now) => {
        samples.push(now - last);
        last = now;
        node.dispatchEvent(
          new PointerEvent("pointermove", {
            bubbles: true,
            pointerType: touch ? "touch" : "mouse",
            clientX:
              bounds.x +
              bounds.width * (0.5 + 0.35 * Math.sin((now - start) / 320)),
            clientY:
              bounds.y +
              bounds.height * (0.4 + 0.15 * Math.cos((now - start) / 450)),
          }),
        );
        if (now - start < 3000) requestAnimationFrame(frame);
        else resolve();
      };
      requestAnimationFrame(frame);
    });
    return samples;
  }, touch);
  await page.waitForTimeout(1600);
  const counters = () =>
    page.evaluate(() =>
      Object.fromEntries(
        [".arc-cursor", ".horizon-bloom", ".computer canvas"].map(
          (selector) => [
            selector,
            document.querySelector(selector)?.getAttribute("data-frames"),
          ],
        ),
      ),
    );
  const before = await counters();
  await page.waitForTimeout(300);
  const after = await counters();
  frames.sort((a, b) => a - b);
  results.push({
    width,
    height,
    touch,
    medianFrameMs: frames[Math.floor(frames.length * 0.5)],
    p95FrameMs: frames[Math.floor(frames.length * 0.95)],
    settledCounters: { before, after },
    arcActive: await page.locator(".arc-cursor").getAttribute("data-active"),
  });
  await page.close();
}
await fs.writeFile(
  `${output}/effects-profile.json`,
  JSON.stringify(
    {
      note: "Local Chromium software rendering. Three seconds of desktop pointer motion; mobile uses a coarse touch context. No physical GPU or provider latency claim.",
      results,
    },
    null,
    2,
  ),
);
console.log(JSON.stringify(results, null, 2));
await browser.close();
