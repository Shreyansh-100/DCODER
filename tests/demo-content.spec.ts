import { test, expect } from "@playwright/test";

for (const width of [1440, 390]) {
  test(`actual demo data exercises every page and detail flow at ${width}px`, async ({
    page,
    context,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    const errors: string[] = [];
    const failedAssets: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("response", (r) => {
      if (r.url().includes("/assets/demo/") && r.status() !== 200)
        failedAssets.push(r.url());
    });
    await context.route("https://example.com/**", (r) =>
      r.fulfill({
        contentType: "text/html",
        body: "<h1>Demo link destination</h1>",
      }),
    );
    await page.goto("/");
    await expect(page.getByRole("note")).toContainText("Sample people");
    const activity = page.locator(".activity-list details").first();
    await activity.locator("summary").click();
    await expect(activity.locator("p")).toBeVisible();
    await page
      .getByRole("button", { name: "Open terminal", exact: true })
      .click();
    const input = page.getByLabel("Terminal message");
    for (const [command, expected] of [
      ["team", "Aarav Mehta"],
      ["events", "Build Night 01"],
      ["projects", "Signal Desk"],
    ]) {
      await input.fill(command);
      await input.press("Enter");
      await expect(page.locator(".assistant").last()).toContainText(expected);
      await expect(page.locator(".assistant").last()).toContainText("Demo");
    }
    await page.keyboard.press("Escape");
    await page.goto("/about");
    await expect(page.locator(".timeline article")).toHaveCount(4);
    await expect(page.locator(".timeline img")).toHaveCount(2);
    const council = page.getByRole("region", { name: "Core council" });
    await expect(council.locator(".council-panel")).toHaveCount(7);
    await council.getByRole("button", { name: "Next member" }).click();
    await expect(council.getByRole("status")).toHaveText("2 / 7");
    await council
      .getByRole("button", {
        name: "Open Maya Rao, Vice President",
        exact: true,
      })
      .click();
    await expect(page.getByRole("dialog")).toContainText("FICTIONAL PERSON");
    await expect(page.getByRole("dialog")).toContainText("developer tooling");
    await page.keyboard.press("Escape");
    await page.goto("/events");
    await expect(page.locator(".event-card")).toHaveCount(8);
    await expect(
      page.locator(".arena-stack > .scroll-stack__slot"),
    ).toHaveCount(4);
    await page.getByRole("button", { name: "Workshop", exact: true }).click();
    await expect(page.locator(".event-card")).toHaveCount(2);
    await page
      .getByRole("button", { name: /Web, From First Principles/ })
      .click();
    await expect(page.getByRole("dialog")).toContainText("SAMPLE DATE");
    await expect(page.getByRole("dialog").getByRole("listitem")).toHaveCount(3);
    const popupPromise = page.waitForEvent("popup");
    await page.getByRole("link", { name: "Open demo website" }).click();
    const popup = await popupPromise;
    await expect(popup.getByRole("heading")).toHaveText(
      "Demo link destination",
    );
    await popup.close();
    await page.keyboard.press("Escape");
    await page.getByRole("button", { name: "All events", exact: true }).click();
    await expect(page.locator(".event-card")).toHaveCount(8);
    await page.getByRole("button", { name: /Build Night 01/ }).click();
    await expect(page.getByRole("dialog").locator("img")).toHaveCount(3);
    await page.keyboard.press("Escape");
    await page.goto("/projects");
    await expect(page.locator(".archive-row")).toHaveCount(5);
    await expect(page.locator(".project-module")).toHaveCount(4);
    await page
      .getByRole("button", { name: /Small Models, Useful Answers/ })
      .click();
    await expect(page.getByRole("dialog")).toContainText("Abstract");
    await expect(page.getByRole("dialog")).toContainText("DEMO-DOI-001");
    await expect(page.getByRole("dialog")).toContainText("Zoya Ahmed");
    await page.keyboard.press("Escape");
    await page.getByRole("button", { name: /Signal Desk/ }).click();
    await expect(page.getByRole("dialog").getByRole("listitem")).toHaveCount(3);
    await expect(page.getByRole("dialog")).toContainText("TypeScript / React");
    await expect(page.getByRole("dialog")).toContainText(
      "not a real recruitment call",
    );
    await page.keyboard.press("Escape");
    await expect(
      page.getByRole("link", { name: "Demo contact", exact: false }),
    ).toHaveAttribute("href", "mailto:demo@dcoder.example");
    await expect(
      page.getByRole("link", { name: "Demo email", exact: false }),
    ).toHaveAttribute("href", "mailto:demo@dcoder.example");
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    expect(failedAssets).toEqual([]);
    expect(errors).toEqual([]);
  });
}
