import { chromium } from "@playwright/test";
import fs from "node:fs/promises";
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
  const page = await browser.newPage({ viewport: { width, height } });
  await page.addInitScript(() => sessionStorage.setItem("dcoder-boot", "1"));
  await page.goto("http://localhost:5173");
  await page.locator(".home-stack").waitFor();
  await page.waitForTimeout(1200);
  const samples = await page.evaluate(async () => {
    const r = document.querySelector(".home-stack").getBoundingClientRect();
    const startY = r.top + scrollY;
    window.scrollTo(0, startY);
    const frames = [];
    await new Promise((resolve) => {
      const start = performance.now();
      let last = start;
      function frame(now) {
        frames.push(now - last);
        last = now;
        scrollTo(
          0,
          startY + Math.min(1, (now - start) / 3500) * (r.height - innerHeight),
        );
        if (now - start < 3500) requestAnimationFrame(frame);
        else resolve();
      }
      requestAnimationFrame(frame);
    });
    return frames;
  });
  samples.sort((a, b) => a - b);
  results.push({
    width,
    height,
    medianFrameMs: samples[Math.floor(samples.length * 0.5)],
    p95FrameMs: samples[Math.floor(samples.length * 0.95)],
  });
  await page.close();
}
await fs.writeFile(
  "artifacts/refinement/scroll-profile.json",
  JSON.stringify(results, null, 2),
);
console.log(results);
await browser.close();
