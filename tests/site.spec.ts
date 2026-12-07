import { test, expect } from "@playwright/test";
test("first boot lasts approximately seven seconds and is session-scoped", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.addInitScript(() => {
    const timings = { start: 0, end: 0 };
    Object.assign(window, { bootTimings: timings });
    const observer = new MutationObserver(() => {
      const boot = document.querySelector(".boot");
      if (boot && !timings.start) timings.start = performance.now();
      if (!boot && timings.start && !timings.end) {
        timings.end = performance.now();
        observer.disconnect();
      }
    });
    observer.observe(document, { childList: true, subtree: true });
  });
  await page.goto("/");
  await expect(page.locator(".boot")).toBeVisible();
  await page.waitForTimeout(400);
  expect(
    await page.locator(".boot canvas").evaluate((el) => {
      const canvas = el as HTMLCanvasElement;
      return canvas
        .getContext("2d")!
        .getImageData(0, 0, canvas.width, canvas.height)
        .data.some((value, i) => i % 4 !== 3 && value > 40);
    }),
  ).toBe(true);
  await expect(page.locator(".boot")).toHaveCount(0, { timeout: 9000 });
  const duration = await page.evaluate(() => {
    const t = (
      window as unknown as { bootTimings: { start: number; end: number } }
    ).bootTimings;
    return t.end - t.start;
  });
  expect(duration).toBeGreaterThan(6700);
  expect(duration).toBeLessThan(8200);
  await page.reload();
  await expect(page.locator(".boot")).toHaveCount(0);
  expect(errors).toEqual([]);
});
test("Escape skips boot, restores usable content, and reduced motion skips it", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator(".boot")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.locator(".boot")).toHaveCount(0);
  await expect(page.locator("#site")).not.toHaveAttribute("inert", "");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.evaluate(() => sessionStorage.clear());
  await page.reload();
  await expect(page.locator(".boot")).toHaveCount(0);
});
for (const width of [360, 390, 768, 1024, 1440])
  test(`all routes fit and render at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    for (const path of ["/", "/about", "/events", "/projects"]) {
      await page.goto(path);
      await expect(page.locator("h1")).toBeVisible();
      await expect(page.locator("footer")).toBeVisible();
      await expect(page.locator(".boot")).toHaveCount(0);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBe(true);
    }
    expect(errors).toEqual([]);
  });
test("terminal opens immediately, handles fallback/commands and restores focus", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.route("**/api/chat", (r) =>
    r.fulfill({
      status: 503,
      contentType: "application/json",
      body: '{"error":"unavailable"}',
    }),
  );
  await page.goto("/");
  const trigger = page.getByRole("button", { name: "Open terminal" });
  await trigger.click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  const input = page.getByLabel("Terminal message");
  await expect(input).toBeEnabled();
  await expect(input).toBeFocused();
  await expect(dialog).not.toContainText(/WebGPU|WebLLM|Groq|download|model/i);
  await input.fill("hello");
  await input.press("Enter");
  await expect(dialog.locator(".assistant")).toContainText("Another human");
  await expect(dialog.getByRole("status")).toContainText("canned wit");
  await expect(input).toBeFocused();
  await input.fill("about");
  await input.press("Enter");
  await expect(dialog.locator(".assistant").last()).toContainText(
    "Delhi Technological University",
  );
  await input.fill("clear");
  await input.press("Enter");
  await expect(dialog.locator(".transcript>div")).toHaveCount(0);
  for (let i = 0; i < 7; i++) {
    await page.keyboard.press("Tab");
    expect(
      await page.evaluate(
        () =>
          document.activeElement === document.body ||
          !!document.activeElement?.closest("dialog"),
      ),
    ).toBe(true);
  }
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  await expect(trigger).toBeFocused();
  expect(await page.evaluate(() => document.body.style.overflow)).not.toBe(
    "hidden",
  );
});
test("mobile navigation changes route, closes menu, and updates active state", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.getByRole("button", { name: "Menu" }).click();
  await page
    .getByRole("navigation")
    .getByRole("link", { name: "The Lab" })
    .click();
  await expect(page).toHaveURL("/projects");
  await expect(page.getByRole("button", { name: "Menu" })).toHaveAttribute(
    "aria-expanded",
    "false",
  );
  await expect(page.locator("h1")).toContainText("Always");
});
test("missing WebGL preserves a keyboard-accessible terminal", async ({
  page,
}) => {
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (
      type: string,
      ...args: unknown[]
    ) {
      if (type === "webgl2" || type === "webgl") return null;
      return original.apply(this, [type, ...args] as never);
    } as typeof original;
  });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.getByText("3D graphics unavailable.")).toBeVisible();
  await page.getByRole("button", { name: "Open terminal" }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
});
test("guardian renders and unmounts on scroll", async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("dcoder-boot", "1"));
  await page.goto("/about");
  await expect(page.locator(".guardian")).toBeVisible();
  await page.waitForTimeout(600);
  await page.mouse.wheel(0, 180);
  await expect(page.locator(".guardian")).toHaveCount(0);
});

test("verified-record components expand fixture events, council and project dossiers", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const fixtureModules = {
    events: [
      {
        id: "test-event",
        name: "TEST ONLY event",
        date: "2026-01-10",
        category: "Workshop",
        shortDescription: "Test summary",
        fullDescription: "Test event details",
        websiteUrl: "https://example.com/event",
      },
    ],
    council: [
      {
        id: "test-a",
        name: "TEST ONLY member A",
        position: "Test role A",
        branch: "Test branch",
        bio: "Test introduction A",
      },
      {
        id: "test-b",
        name: "TEST ONLY member B",
        position: "Test role B",
        branch: "Test branch B",
        bio: "Test introduction B",
      },
    ],
    archive: [
      {
        id: "test-paper",
        type: "research",
        title: "TEST ONLY paper",
        summary: "Test paper summary",
        abstract: "Test abstract",
        venue: "Test venue",
      },
    ],
    projects: [
      {
        id: "test-project",
        title: "TEST ONLY active project",
        summary: "Test summary",
        status: "Test status",
        objectives: ["Test objective"],
        technologies: ["Test technology"],
        collaboration: "Test collaboration",
      },
    ],
  };
  for (const [name, records] of Object.entries(fixtureModules))
    await page.route(`**/src/data/${name}.ts*`, (route) =>
      route.fulfill({
        contentType: "application/javascript",
        body: `export const ${name} = ${JSON.stringify(records)};`,
      }),
    );
  await page.goto("/events");
  await page.getByRole("button", { name: /TEST ONLY event/ }).click();
  await expect(page.getByRole("dialog")).toContainText("Test event details");
  await expect(page.getByRole("dialog").getByRole("link")).toHaveAttribute(
    "href",
    "https://example.com/event",
  );
  await page.keyboard.press("Escape");
  await page.goto("/about");
  await page.getByRole("button", { name: "Next member" }).click();
  await page
    .getByRole("button", { name: "Open TEST ONLY member B, Test role B" })
    .click();
  await expect(page.getByRole("dialog")).toContainText("Test introduction B");
  await page.keyboard.press("Escape");
  await page.goto("/projects");
  await page.getByRole("button", { name: /TEST ONLY paper/ }).click();
  await expect(page.getByRole("dialog")).toContainText("Test abstract");
  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: /TEST ONLY active project/ }).click();
  await expect(page.getByRole("dialog")).toContainText("Test objective");
});
test("actual CRT canvas responds to the pointer and returns to neutral", async ({
  page,
}) => {
  await page.addInitScript(() => sessionStorage.setItem("dcoder-boot", "1"));
  await page.goto("/");
  const canvas = page.locator(".computer canvas");
  await canvas.waitFor();
  await page.waitForTimeout(450);
  await page.mouse.move(10, 10);
  await page.waitForTimeout(500);
  const before = await canvas.screenshot();
  const bounds = await canvas.boundingBox();
  await page.mouse.move(
    bounds!.x + bounds!.width * 0.85,
    bounds!.y + bounds!.height * 0.4,
  );
  await page.waitForTimeout(750);
  const after = await canvas.screenshot();
  expect(Buffer.compare(before, after)).not.toBe(0);
  await page.mouse.move(10, 10);
  await page.waitForTimeout(1200);
  await expect(
    page.getByRole("button", { name: "Open terminal" }),
  ).toBeVisible();
});

test("locked typography, palette and on-demand scene remain stable at rest", async ({
  page,
}) => {
  await page.addInitScript(() => sessionStorage.setItem("dcoder-boot", "1"));
  await page.goto("/");
  await page.locator(".computer canvas").waitFor();
  await page.mouse.move(5, 5);
  await page.waitForTimeout(1400);
  const fonts = await page.evaluate(() => ({
    heading: getComputedStyle(document.querySelector("h1")!).fontFamily,
    body: getComputedStyle(document.body).fontFamily,
    mono: getComputedStyle(document.querySelector(".mono")!).fontFamily,
    canvas: getComputedStyle(document.documentElement)
      .getPropertyValue("--canvas")
      .trim(),
  }));
  expect(fonts.heading).toContain("Space Grotesk");
  expect(fonts.body).toContain("Inter");
  expect(fonts.mono).toContain("IBM Plex Mono");
  expect(fonts.canvas).toBe("#050505");
  const canvas = page.locator(".computer canvas");
  const first = await canvas.getAttribute("data-frames");
  expect(Number(first)).toBeGreaterThan(0);
  await page.waitForTimeout(1000);
  expect(await canvas.getAttribute("data-frames")).toBe(first);
  const bounds = await canvas.boundingBox();
  await page.mouse.move(
    bounds!.x + bounds!.width * 0.9,
    bounds!.y + bounds!.height * 0.3,
  );
  await page.waitForTimeout(500);
  expect(Number(await canvas.getAttribute("data-frames"))).toBeGreaterThan(
    Number(first),
  );
  await page.getByRole("button", { name: "Open terminal" }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  const paused = await canvas.getAttribute("data-frames");
  await page.waitForTimeout(600);
  expect(await canvas.getAttribute("data-frames")).toBe(paused);
});

for (const width of [1440, 390])
  test(`cloud stream is immediate and cancellable without GPU at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.addInitScript(() => {
      Object.defineProperty(navigator, "gpu", {
        configurable: true,
        get() {
          throw new Error("Terminal must not access GPU");
        },
      });
      const original = window.fetch;
      window.fetch = async (input, init) => {
        if (input === "/api/chat") {
          let timer: ReturnType<typeof setTimeout>;
          return new Response(
            new ReadableStream({
              start(c) {
                c.enqueue(
                  new TextEncoder().encode(
                    'data: {"choices":[{"delta":{"content":"Hello from the stream"}}]}\n\n',
                  ),
                );
                timer = setTimeout(() => {
                  c.enqueue(
                    new TextEncoder().encode(
                      'data: {"choices":[{"delta":{"content":" — finished."}}]}\n\ndata: [DONE]\n\n',
                    ),
                  );
                  c.close();
                }, 2000);
                init?.signal?.addEventListener(
                  "abort",
                  () => {
                    clearTimeout(timer);
                    c.error(new DOMException("Stopped", "AbortError"));
                  },
                  { once: true },
                );
              },
              cancel() {
                clearTimeout(timer);
              },
            }),
            { headers: { "Content-Type": "text/event-stream" } },
          );
        }
        return original(input, init);
      };
    });
    await page.goto("/");
    await page.getByRole("button", { name: "Open terminal" }).click();
    await page.getByLabel("Terminal message").fill("Talk to me");
    await page.getByLabel("Terminal message").press("Enter");
    await expect(page.locator(".assistant")).toContainText(
      "Hello from the stream",
    );
    await expect(page.locator(".assistant")).not.toContainText("finished");
    await page.getByRole("button", { name: "Stop generation" }).click();
    await expect(page.getByLabel("Terminal message")).toBeEnabled();
    await expect(page.getByLabel("Terminal message")).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toHaveCount(0);
  });
test("quota fallback remains usable and the next request can recover", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  let count = 0;
  await page.route("**/api/chat", (route) => {
    count++;
    return route.fulfill(
      count === 1
        ? {
            status: 429,
            contentType: "application/json",
            body: '{"error":"slow_down"}',
          }
        : {
            contentType: "text/event-stream",
            body: 'data: {"choices":[{"delta":{"content":"Connection recovered."}}]}\n\ndata: [DONE]\n\n',
          },
    );
  });
  await page.goto("/");
  await page.getByRole("button", { name: "Open terminal" }).click();
  const input = page.getByLabel("Terminal message");
  await input.fill("hello");
  await input.press("Enter");
  await expect(page.getByRole("dialog").getByRole("status")).toContainText(
    "breather",
  );
  await expect(page.locator(".assistant")).toContainText("Another human");
  await input.fill("hello again");
  await input.press("Enter");
  await expect(page.locator(".assistant").last()).toContainText(
    "Connection recovered.",
  );
  expect(count).toBe(2);
});
for (const width of [1440, 390])
  test(`homepage stacks overlap naturally and remain readable at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.addInitScript(() => sessionStorage.setItem("dcoder-boot", "1"));
    await page.goto("/");
    const slots = page.locator(".home-stack > .scroll-stack__slot");
    await expect(slots).toHaveCount(3);
    await page.evaluate(() => {
      const s = document.querySelector(".home-stack > .scroll-stack__slot")!;
      window.scrollTo(
        0,
        s.getBoundingClientRect().top + scrollY + s.clientHeight * 0.85,
      );
    });
    await page.waitForTimeout(150);
    const scale = await slots
      .first()
      .locator(".scroll-stack-card")
      .evaluate((e) => getComputedStyle(e).transform);
    expect(scale).not.toBe("none");
    expect(scale).not.toContain("matrix(1, 0, 0, 1");
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    await page.screenshot({
      path: `artifacts/original-effects/stack-${width}.png`,
    });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect(slots.first()).toHaveCSS("position", "relative");
  });
test("arc cursor preserves native controls and stops drawing when idle", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.addInitScript(() => sessionStorage.setItem("dcoder-boot", "1"));
  await page.goto("/");
  await page.locator(".computer canvas").waitFor();
  await page.waitForTimeout(1200);
  const arc = page.locator(".arc-cursor");
  await expect(arc).toHaveCount(1);
  await expect(page.locator(".magnet")).toHaveCount(0);
  await page.mouse.move(600, 170);
  for (let i = 0; i < 12; i++) {
    await page.mouse.move(600 + i * 16, 170 + i * 2);
    await page.waitForTimeout(12);
  }
  await expect(arc).toHaveAttribute("data-active", "true");
  const ink = await arc.evaluate((el) => {
    const c = el as HTMLCanvasElement;
    return c
      .getContext("2d")!
      .getImageData(0, 0, c.width, c.height)
      .data.some((n, i) => i % 4 === 3 && n > 0);
  });
  expect(ink).toBe(true);
  await page.waitForTimeout(450);
  await expect(arc).toHaveAttribute("data-active", "false");
  const frames = await arc.getAttribute("data-frames");
  await page.waitForTimeout(250);
  expect(await arc.getAttribute("data-frames")).toBe(frames);
  const heading = await page.locator("h1").boundingBox();
  await page.mouse.move(heading!.x + 20, heading!.y + 20);
  await expect(arc).toHaveAttribute("data-active", "false");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(arc).toBeHidden();
  await page.getByRole("button", { name: "Open terminal" }).focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect(page.getByLabel("Terminal message")).toBeFocused();
});

for (const width of [1440, 390])
  test(`event and work collections stack with test-only records at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.addInitScript(() => sessionStorage.setItem("dcoder-boot", "1"));
    const events = Array.from({ length: 6 }, (_, i) => ({
      id: `fixture-${i}`,
      name: `TEST ONLY event ${i + 1}`,
      date: "2026-01-10",
      shortDescription:
        "Test collection layout. Not a published society record.",
      fullDescription: "Test details.",
    }));
    const archive = Array.from({ length: 3 }, (_, i) => ({
      id: `fixture-work-${i}`,
      type: "project",
      title: `TEST ONLY archive ${i + 1}`,
      summary: "Test archive composition.",
      details: "Test details.",
    }));
    const projects = Array.from({ length: 3 }, (_, i) => ({
      id: `fixture-project-${i}`,
      title: `TEST ONLY project ${i + 1}`,
      summary: "Test project composition.",
      status: "Test status",
    }));
    for (const [name, records] of Object.entries({ events, archive, projects }))
      await page.route(`**/src/data/${name}.ts*`, (r) =>
        r.fulfill({
          contentType: "application/javascript",
          body: `export const ${name}=${JSON.stringify(records)};`,
        }),
      );
    for (const [route, selector] of [
      ["/events", ".arena-stack"],
      ["/projects", ".lab-stack"],
    ]) {
      await page.goto(route);
      const slots = page.locator(`${selector} > .scroll-stack__slot`);
      await expect(slots).toHaveCount(3);
      await page.evaluate((selector) => {
        const s = document.querySelector(selector + " > .scroll-stack__slot")!;
        window.scrollTo(
          0,
          s.getBoundingClientRect().top + scrollY + s.clientHeight * 0.8,
        );
      }, selector);
      await page.waitForTimeout(200);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBe(true);
      await page.screenshot({
        path: `artifacts/original-effects/${route.slice(1)}-fixture-${width}.png`,
      });
      await expect(slots.first()).toHaveCSS("position", "sticky");
    }
  });
test("coarse touch retains native controls without an arc or background loop", async ({
  browser,
}) => {
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
    reducedMotion: "reduce",
  });
  const page = await context.newPage();
  await page.goto("http://localhost:5173");
  await expect(page.locator(".arc-cursor")).toBeHidden();
  await page.getByRole("button", { name: "Open terminal" }).tap();
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect(page.getByLabel("Terminal message")).toBeEnabled();
  expect(
    await page.locator(".horizon-bloom").getAttribute("data-frames"),
  ).toBeNull();
  await context.close();
});

for (const width of [1440, 390])
  test(`curved council wall supports navigation, dossiers, drag and page scrolling at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.addInitScript(() => sessionStorage.setItem("dcoder-boot", "1"));
    const records = Array.from({ length: 5 }, (_, i) => ({
      id: `fixture-member-${i}`,
      name: `TEST ONLY member ${i + 1}`,
      position: `Test role ${i + 1}`,
      branch: "Test branch",
      bio: `Test introduction ${i + 1}`,
      photo: `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="500"><rect width="400" height="500" fill="#${["243945", "33383e", "31454a", "373743", "2e393d"][i]}"/><text x="28" y="240" fill="#c4d5dc" font-family="monospace" font-size="26">TEST ONLY IMAGE ${i + 1}</text></svg>`)}`,
    }));
    await page.route("**/src/data/council.ts*", (r) =>
      r.fulfill({
        contentType: "application/javascript",
        body: `export const council=${JSON.stringify(records)};`,
      }),
    );
    await page.goto("/about");
    const wall = page.getByRole("region", { name: "Core council" });
    await wall.scrollIntoViewIfNeeded();
    await expect(wall.getByRole("status")).toHaveText("1 / 5");
    await wall.getByRole("button", { name: "Next member" }).click();
    await expect(wall.getByRole("status")).toHaveText("2 / 5");
    const member = wall.getByRole("button", {
      name: "Open TEST ONLY member 2, Test role 2",
    });
    await member.focus();
    await page.keyboard.press("Enter");
    await expect(page.getByRole("dialog")).toContainText("Test introduction 2");
    await page.keyboard.press("Escape");
    await expect(member).toBeFocused();
    await page.keyboard.press("ArrowRight");
    await expect(wall.getByRole("status")).toHaveText("3 / 5");
    await expect(
      wall.getByRole("button", {
        name: "Open TEST ONLY member 3, Test role 3",
      }),
    ).toBeFocused();
    await page.waitForTimeout(650);
    const bounds = await wall.locator(".council-carousel__stage").boundingBox();
    await page.mouse.move(bounds!.x + bounds!.width * 0.7, bounds!.y + 110);
    await page.mouse.down();
    await page.mouse.move(bounds!.x + bounds!.width * 0.2, bounds!.y + 114, {
      steps: 16,
    });
    await page.mouse.up();
    await expect(wall.getByRole("status")).not.toHaveText("3 / 5");
    await expect(page.getByRole("dialog")).toHaveCount(0);
    await page.waitForTimeout(600);
    await page.screenshot({
      path: `artifacts/original-effects/council-${width}.png`,
    });
    const before = await page.evaluate(() => scrollY);
    await page.mouse.wheel(0, 140);
    await page.waitForTimeout(200);
    expect(await page.evaluate(() => scrollY)).toBeGreaterThan(before);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await wall.getByRole("button", { name: "Previous member" }).click();
    const frame = await wall
      .locator(".council-carousel__stage")
      .getAttribute("data-frames");
    await page.waitForTimeout(250);
    expect(
      await wall
        .locator(".council-carousel__stage")
        .getAttribute("data-frames"),
    ).toBe(frame);
  });

test("horizon is decorative, settles at rest and suspends offscreen", async ({
  page,
}) => {
  await page.addInitScript(() => sessionStorage.setItem("dcoder-boot", "1"));
  await page.goto("/");
  await page.locator(".computer canvas").waitFor();
  await page.waitForTimeout(1200);
  const horizon = page.locator(".horizon-bloom");
  await expect(horizon).toHaveAttribute("aria-hidden", "true");
  await page.mouse.move(1250, 180);
  await page.waitForTimeout(1600);
  const atRest = await horizon.getAttribute("data-frames");
  await page.waitForTimeout(200);
  expect(await horizon.getAttribute("data-frames")).toBe(atRest);
  await page.locator(".computer").dispatchEvent("pointermove", {
    pointerType: "mouse",
    clientX: 1000,
    clientY: 450,
  });
  await page.waitForTimeout(150);
  expect(await horizon.getAttribute("data-frames")).toBe(atRest);
  await page.evaluate(() => window.scrollTo(0, 1700));
  await expect(horizon).toHaveAttribute("data-visible", "false");
  const offscreen = await horizon.getAttribute("data-frames");
  await page.mouse.move(100, 200);
  await page.waitForTimeout(200);
  expect(await horizon.getAttribute("data-frames")).toBe(offscreen);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(horizon.locator(".horizon-bloom__sun")).toHaveCSS(
    "transform",
    "none",
  );
});

test("council touch swipes navigate horizontally while vertical swipes scroll the page", async ({
  browser,
}) => {
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
    reducedMotion: "reduce",
  });
  const page = await context.newPage();
  const records = Array.from({ length: 5 }, (_, i) => ({
    id: `touch-${i}`,
    name: `TEST ONLY touch member ${i}`,
    position: "Test role",
    branch: "Test branch",
    bio: "Test bio",
  }));
  await page.route("**/src/data/council.ts*", (r) =>
    r.fulfill({
      contentType: "application/javascript",
      body: `export const council=${JSON.stringify(records)};`,
    }),
  );
  await page.goto("http://localhost:5173/about");
  const wall = page.getByRole("region", { name: "Core council" });
  await wall.scrollIntoViewIfNeeded();
  const box = await wall.locator(".council-carousel__stage").boundingBox();
  const cdp = await context.newCDPSession(page);
  const swipe = async (x: number, y: number, dx: number, dy: number) => {
    await cdp.send("Input.dispatchTouchEvent", {
      type: "touchStart",
      touchPoints: [{ x, y, id: 0 }],
    });
    for (let i = 1; i <= 10; i++) {
      await cdp.send("Input.dispatchTouchEvent", {
        type: "touchMove",
        touchPoints: [{ x: x + (dx * i) / 10, y: y + (dy * i) / 10, id: 0 }],
      });
      await page.waitForTimeout(16);
    }
    await cdp.send("Input.dispatchTouchEvent", {
      type: "touchEnd",
      touchPoints: [],
    });
  };
  await swipe(305, box!.y + 120, -230, 2);
  await expect(wall.getByRole("status")).not.toHaveText("1 / 5");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  const index = await wall.getByRole("status").textContent();
  const before = await page.evaluate(() => scrollY);
  await swipe(195, box!.y + 180, 1, -130);
  await page.waitForTimeout(200);
  expect(await page.evaluate(() => scrollY)).toBeGreaterThan(before + 30);
  await expect(wall.getByRole("status")).toHaveText(index!);
  await expect(page.locator(".arc-cursor")).toBeHidden();
  await context.close();
});

test("CRT is the only terminal entry, with a small hover/focus hint", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.getByText("Meet the machine", { exact: true })).toHaveCount(
    0,
  );
  await expect(page.getByText("Enter terminal", { exact: true })).toHaveCount(
    0,
  );
  const trigger = page.getByRole("button", {
    name: "Open terminal",
    exact: true,
  });
  await expect(trigger).toHaveCount(1);
  const hint = trigger.locator(".computer-hint");
  await expect(hint).toHaveCSS("opacity", "0");
  await trigger.hover();
  await expect(hint).toHaveCSS("opacity", "1");
  await page.mouse.move(10, 10);
  await expect(hint).toHaveCSS("opacity", "0");
  await trigger.focus();
  await expect(hint).toHaveCSS("opacity", "1");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect(page.getByLabel("Terminal message")).toBeFocused();
});

test("wordmark reveals slowly after boot and keeps its width stable", async ({
  page,
}) => {
  await page.addInitScript(() => sessionStorage.setItem("dcoder-boot", "1"));
  await page.goto("/");
  const title = page.locator(".hero-title");
  await title.waitFor();
  const width = await title.evaluate((el) => el.getBoundingClientRect().width);
  await page.waitForTimeout(650);
  expect(await page.locator(".decrypt-live").textContent()).not.toBe("D_CODER");
  expect(
    await title.evaluate((el) => el.getBoundingClientRect().width),
  ).toBeCloseTo(width, 0);
  await expect(page.locator(".decrypt-live")).toHaveText("D_CODER", {
    timeout: 3000,
  });
});
