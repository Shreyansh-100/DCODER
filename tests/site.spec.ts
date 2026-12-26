import { test, expect, type Page } from "@playwright/test";

test.afterEach(async ({ page }) => {
  expect(await page.pageErrors()).toEqual([]);
});

async function skipBoot(page: Page) {
  await page.addInitScript(() => sessionStorage.setItem("dcoder-boot", "1"));
}

test("first boot lasts approximately seven seconds and is session-scoped", async ({
  page,
}) => {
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
  const canvas = page.locator(".boot canvas");
  await expect
    .poll(() =>
      canvas.evaluate((el) => {
        const canvas = el as HTMLCanvasElement;
        return canvas
          .getContext("2d")!
          .getImageData(0, canvas.height - 32, canvas.width, 32)
          .data.some((value, i) => i % 4 !== 3 && value > 40);
      }),
    )
    .toBe(true);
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
for (const width of [360, 390, 768, 844, 1024, 1440])
  test(`all routes fit and render at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: width === 844 ? 390 : 900 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    for (const path of ["/", "/about", "/events", "/projects", "/faculty"]) {
      await page.goto(path);
      await expect(page.locator("h1")).toBeVisible();
      await expect(page.locator("footer")).toBeVisible();
      await expect(page.locator("nav a[aria-current=page]")).toHaveAttribute(
        "href",
        path,
      );
      await expect(page.locator(".guardian")).toHaveCount(0);
      await expect(
        page.locator('a[href*="example.com"], a[href*="dcoder.example"]'),
      ).toHaveCount(0);
      await page.evaluate(() => document.fonts.ready);
      const overflow = await page
        .locator("h1, .header, .page-intro, .hero-side, .home-feature-card")
        .evaluateAll((nodes) =>
          nodes
            .filter((el) => {
              const rect = el.getBoundingClientRect();
              return (
                rect.left < -1 ||
                rect.right > innerWidth + 1 ||
                el.scrollWidth > el.clientWidth + 1
              );
            })
            .map((el) => el.className || el.tagName),
        );
      expect(overflow, path).toEqual([]);
      await expect(page.locator(".boot")).toHaveCount(0);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBe(true);
    }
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
  await page.getByRole("button", { name: "Menu" }).click();
  await expect(
    page.getByRole("navigation").getByRole("link").last(),
  ).toContainText("Faculty");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("button", { name: "Menu" })).toBeFocused();
});
test("missing WebGL preserves a keyboard-accessible terminal", async ({
  page,
}) => {
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (
      this: HTMLCanvasElement,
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
  await page.getByRole("button", { name: "Open terminal" }).press("Enter");
  await expect(page.getByLabel("Terminal message")).toBeFocused();
});
test("the Lab guardian plays without blocking scrolling and can be dismissed", async ({
  page,
}) => {
  await skipBoot(page);
  await page.goto("/about");
  await expect(page.locator("h1")).toBeVisible();
  await expect(page.locator(".guardian")).toHaveCount(0);
  const model = page.waitForResponse("**/guardian.glb");
  await page.goto("/projects");
  expect((await model).ok()).toBe(true);
  await expect(page.locator(".guardian canvas")).toBeVisible();
  await page.mouse.wheel(0, 180);
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(40);
  await expect(page.locator(".guardian")).toBeVisible();
  await page.keyboard.press("Escape");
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
        body: `export const ${name} = ${JSON.stringify(records)};
               ${name === "events" ? "export const eventDateLabel = event => event.date;" : ""}`,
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
  await page.getByRole("button", { name: /TEST ONLY member B/ }).click();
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
  await skipBoot(page);
  await page.setViewportSize({ width: 960, height: 680 });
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
  await skipBoot(page);
  await page.setViewportSize({ width: 960, height: 680 });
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
          throw new Error("Terminal must not access WebGPU");
        },
      });
      const original = window.fetch;
      window.fetch = async (input, init) => {
        if (input !== "/api/chat") return original(input, init);
        return new Response(
          new ReadableStream({
            start(controller) {
              const send = (s: string) =>
                controller.enqueue(new TextEncoder().encode(s));
              send('data: {"response":"First chunk"}\n\n');
              window.addEventListener(
                "finish-stream",
                () => {
                  if (init?.signal?.aborted) return;
                  send('data: {"response":" and last."}\n\ndata: [DONE]\n\n');
                  controller.close();
                },
                { once: true },
              );
              init?.signal?.addEventListener(
                "abort",
                () =>
                  controller.error(new DOMException("Stopped", "AbortError")),
                { once: true },
              );
            },
          }),
          { headers: { "Content-Type": "text/event-stream" } },
        );
      };
    });
    await page.goto("/");
    await page.getByRole("button", { name: "Open terminal" }).click();
    const input = page.getByLabel("Terminal message");
    const stop = page.getByRole("button", { name: "Stop generation" });
    const prompt = page.locator(".terminal-prompt");
    for (const cancel of [false, true]) {
      await input.fill("Talk to me");
      await input.press("Enter");
      const reply = page.locator(".assistant").last();
      await expect(reply).toHaveText("First chunk");
      await expect(stop).toBeFocused();
      await expect(prompt).toHaveCount(0);
      await expect(input).toHaveCount(0);
      if (cancel) await stop.click();
      else
        await page.evaluate(() =>
          window.dispatchEvent(new Event("finish-stream")),
        );
      await expect(input).toBeFocused();
      await expect(prompt).toHaveText("C:\\Users\\visitor>");
      await expect(reply).toHaveText(
        cancel ? "First chunk" : "First chunk and last.",
      );
    }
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
    if (count === 2) {
      expect(route.request().postDataJSON().messages).toEqual([
        { role: "user", content: "hello" },
        {
          role: "assistant",
          content: expect.stringContaining("Another human"),
        },
        { role: "user", content: "hello again" },
      ]);
    }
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
for (const width of [1440, 390]) {
  test(`Home and Lab cards enter from alternating sides in both scroll directions at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    await skipBoot(page);
    for (const path of ["/", "/projects"]) {
      await page.goto(path);
      const entries = page.locator(".side-entrance");
      await expect(entries).toHaveCount(path === "/" ? 4 : 7);
      await page.evaluate(() => document.fonts.ready);
      for (const i of [0, 1]) {
        const entry = entries.nth(i);
        await expect(entry).toHaveAttribute(
          "data-entry-from",
          i ? "left" : "right",
        );
        const moveTo = async (edge: "top" | "center" | "bottom") => {
          await entry.evaluate((el, edge) => {
            const rect = el.getBoundingClientRect();
            const y =
              edge === "top"
                ? 70 - rect.height
                : edge === "bottom"
                  ? innerHeight - 70
                  : (innerHeight - rect.height) / 2;
            window.scrollBy(0, rect.top - y);
          }, edge);
          if (edge === "center") {
            await expect(entry).toHaveCSS("transform", "none");
            await expect(entry).toHaveCSS("opacity", "1");
          } else {
            await expect
              .poll(() =>
                entry.evaluate((el) =>
                  Math.sign(
                    new DOMMatrixReadOnly(getComputedStyle(el).transform).m41,
                  ),
                ),
              )
              .toBe(i ? -1 : 1);
          }
        };
        await moveTo("bottom");
        await moveTo("center");
        await moveTo("top");
        await moveTo("center");
      }
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBe(true);
    }
    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect(page.locator(".side-entrance").last()).toHaveCSS(
      "transform",
      "none",
    );
  });

  test(`Arena stacks past event pairs and disables pinning for reduced motion at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    await skipBoot(page);
    await page.goto("/events");
    const slots = page.locator('[data-event-state="past"] .scroll-stack__slot');
    await expect(slots).toHaveCount(3);
    await expect(slots.first()).toHaveCSS("position", "sticky");
    await slots
      .nth(1)
      .evaluate((el) =>
        window.scrollBy(0, el.getBoundingClientRect().top - innerHeight * 0.4),
      );
    await expect(slots.first().locator(".scroll-stack-card")).not.toHaveCSS(
      "transform",
      "none",
    );
    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect(slots.first()).toHaveCSS("position", "relative");
    await expect(slots.first().locator(".scroll-stack-card")).toHaveCSS(
      "transform",
      "none",
    );
  });
}

for (const width of [1440, 390])
  test(`curved council wall supports navigation, dossiers, drag and page scrolling at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    await skipBoot(page);
    await page.goto("/about");
    const wall = page.getByRole("region", { name: "Core council" });
    await wall.scrollIntoViewIfNeeded();
    await expect(wall.getByRole("status")).toHaveText("1 / 5");
    await wall.getByRole("button", { name: "Next member" }).click();
    await expect(wall.getByRole("status")).toHaveText("2 / 5");
    const member = wall.getByRole("button", {
      name: /Shreyansh Verma/,
    });
    await member.focus();
    await page.keyboard.press("Enter");
    await expect(page.getByRole("dialog")).toContainText("Shreyansh Verma");
    await page.keyboard.press("Escape");
    await expect(member).toBeFocused();
    await page.keyboard.press("ArrowRight");
    await expect(wall.getByRole("status")).toHaveText("3 / 5");
    await expect(
      wall.getByRole("button", {
        name: /Shreyansh Dayal/,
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
    const before = await page.evaluate(() => scrollY);
    await page.mouse.wheel(0, 140);
    await expect
      .poll(() => page.evaluate(() => scrollY))
      .toBeGreaterThan(before);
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

test("spiral reacts to the pointer, clears navigation and pauses behind dialogs or for reduced motion", async ({
  page,
}) => {
  await skipBoot(page);
  await page.setViewportSize({ width: 900, height: 640 });
  await page.addInitScript(() => {
    const gl = WebGL2RenderingContext.prototype;
    const uniform = gl.uniform4f;
    gl.uniform4f = function (location, x, y, z, w) {
      const el = this.canvas;
      if (
        el instanceof HTMLCanvasElement &&
        el.classList.contains("line-spiral-canvas")
      ) {
        el.dataset.renders = String(Number(el.dataset.renders ?? 0) + 1);
        el.dataset.lift = String(z);
      }
      return uniform.call(this, location, x, y, z, w);
    };
  });
  await page.goto("/");
  const spiral = page.locator(".site-line-spiral");
  await expect(spiral).toHaveAttribute("aria-hidden", "true");
  await expect(spiral).toHaveCSS("pointer-events", "none");
  await expect(page.locator(".arc-cursor, .glow-cursor")).toHaveCount(0);
  const header = await page.locator(".header").boundingBox();
  const top = await spiral.evaluate((el) =>
    parseFloat(getComputedStyle(el).getPropertyValue("--spiral-nav-clearance")),
  );
  expect(top).toBeCloseTo(header!.height, 0);
  const canvas = spiral.locator("canvas");
  await page.mouse.move(600, 240);
  await expect
    .poll(async () => Number(await canvas.getAttribute("data-lift")))
    .toBeGreaterThan(0);
  const expectPaused = async () => {
    // Let a queued frame and any change to motion preferences take effect.
    await page.evaluate(
      () =>
        new Promise<void>((resolve) =>
          requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
        ),
    );
    const count = await canvas.getAttribute("data-renders");
    await page.waitForTimeout(300);
    expect(await canvas.getAttribute("data-renders")).toBe(count);
  };
  await page.getByRole("button", { name: "Open terminal" }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await expectPaused();
  const count = await canvas.getAttribute("data-renders");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(canvas).not.toHaveAttribute("data-renders", count!);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expectPaused();
});

test.describe("native touch", () => {
  test.use({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
    reducedMotion: "reduce",
  });
  test("terminal opens with a tap", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Open terminal" }).tap();
    await expect(page.getByLabel("Terminal message")).toBeFocused();
  });
  test("horizontal swipes rotate council cards and vertical swipes scroll", async ({
    page,
    context,
  }) => {
    await page.goto("/about");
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
  });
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
  await page.goto("/");
  await expect(page.locator(".boot")).toBeVisible();
  const title = page.locator(".hero-title");
  await title.waitFor();
  await page.evaluate(() => document.fonts.ready);
  const width = await title.evaluate((el) => el.getBoundingClientRect().width);
  const letters = title.locator(".decrypt-live");
  await expect(letters).toHaveCount(3);
  expect((await letters.allTextContents()).join("")).not.toBe("D_CODER");
  const start = Date.now();
  await page.keyboard.press("Escape");
  await expect(letters).toHaveText(["D", "_", "CODER"]);
  await expect(title.locator("[data-decoding]")).toHaveCount(0);
  expect(Date.now() - start).toBeGreaterThan(1000);
  expect(
    await title.evaluate((el) => el.getBoundingClientRect().width),
  ).toBeCloseTo(width, 0);
});
