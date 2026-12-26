import { test, expect, type Page } from "@playwright/test";

test.afterEach(async ({ page }) => {
  expect(await page.pageErrors()).toEqual([]);
});

async function followCouncilLink(page: Page) {
  await page.locator('main a[href="/about#council"]').click();
  await expect(page).toHaveURL("/about#council");
  await expect(page.locator("#council")).toBeFocused();
  await expect(
    page.getByRole("region", { name: "Core council" }),
  ).toBeInViewport();
}

async function checkImages(page: Page) {
  const broken = await page.evaluate(async () => {
    const failures: string[] = [];
    await Promise.all(
      Array.from(document.images).map(async (image) => {
        image.loading = "eager";
        try {
          await image.decode();
        } catch {
          failures.push(image.src);
        }
      }),
    );
    return failures;
  });
  expect(broken).toEqual([]);
}

async function closeDetails(page: Page) {
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  expect(
    await dialog.evaluate((el) => el.scrollWidth <= el.clientWidth + 1),
  ).toBe(true);
  await dialog.getByRole("button", { name: "Close dialog" }).click();
  await expect(dialog).toHaveCount(0);
}

for (const width of [1440, 390]) {
  test.describe(`Published content at ${width}px`, () => {
    test.use({ viewport: { width, height: 900 }, reducedMotion: "reduce" });

    test("Home links and terminal commands use current society records", async ({
      page,
    }) => {
      await page.goto("/");
      const cards = page.locator(".home-feature-card");
      await expect(cards).toHaveCount(4);
      expect(
        await cards
          .getByRole("link")
          .evaluateAll((links) =>
            links.map((link) => link.getAttribute("href")),
          ),
      ).toEqual(["/about", "/events", "/projects", "/about#council"]);
      await expect(cards.locator("img")).toHaveCount(4);
      await checkImages(page);
      await page.getByRole("button", { name: "Open terminal" }).click();
      const input = page.getByLabel("Terminal message");
      for (const [command, text] of [
        ["team", "Rishi Shah"],
        ["events", "HPC-AMS"],
        ["projects", "Uncertainty-Aware Predictive Intelligence"],
      ]) {
        await input.fill(command);
        await input.press("Enter");
        await expect(page.locator(".assistant").last()).toContainText(text);
      }
      await closeDetails(page);
      await followCouncilLink(page);
    });

    test("Our DNA milestones and Faculty profiles display real records", async ({
      page,
    }) => {
      await page.goto("/about");
      const milestones = page.locator(".timeline article");
      await expect(milestones).toHaveCount(7);
      await expect(milestones.first()).toContainText("2018");
      await expect(milestones.last()).toContainText("Present");
      const first = await milestones.first().boundingBox();
      const second = await milestones.nth(1).boundingBox();
      if (width > 1000) expect(first!.x + first!.width).toBeLessThan(second!.x);
      else expect(first!.x).toBeCloseTo(second!.x, 0);
      await checkImages(page);
      await page.goto("/faculty");
      const carousel = page.getByRole("region", { name: "Faculty mentors" });
      await expect(carousel.locator(".council-panel:visible")).toHaveCount(3);
      await carousel.getByRole("button", { name: "Next member" }).click();
      await expect(carousel.getByRole("status")).toHaveText("2 / 6");
      const selected = carousel.locator('.council-panel[aria-current="true"]');
      await selected.click();
      const dialog = page.getByRole("dialog");
      await expect(
        dialog.getByRole("heading", { name: "Dr. Yeshwant Singh" }),
      ).toBeVisible();
      await expect(dialog).toContainText("Faculty Coordinator");
      await checkImages(page);
      await closeDetails(page);
      await expect(selected).toBeFocused();
    });

    test("The Arena filters initiatives and opens schedules, reports and upcoming details", async ({
      page,
    }) => {
      await page.goto("/events");
      const cards = page.locator(".event-card");
      await expect(cards).toHaveCount(8);
      await expect(
        page.locator('[data-event-state="upcoming"] .event-card'),
      ).toHaveCount(2);
      await checkImages(page);
      const filter = page.getByRole("combobox", { name: /category/i });
      await filter.selectOption({ label: "Technical Workshop" });
      await expect(cards).toHaveCount(1);
      await cards.click();
      const dialog = page.getByRole("dialog");
      await expect(dialog).toContainText("South Asian University");
      await expect(dialog).toContainText("8–9 October 2026");
      await closeDetails(page);
      await filter.selectOption({ label: "All events" });
      await expect(cards).toHaveCount(8);
      await cards.filter({ hasText: "HPC-AMS" }).click();
      await expect(dialog.getByRole("listitem")).toHaveCount(7);
      await expect(
        dialog.getByRole("link", { name: /Official Annual Report/ }),
      ).toHaveAttribute("href", /^https:\/\/drive\.google\.com\/file\//);
      await closeDetails(page);
      await cards.filter({ hasText: "Code to School" }).click();
      await expect(dialog).toContainText("500 students");
      await expect(dialog).not.toContainText("2020");
      await closeDetails(page);
      await cards.filter({ hasText: "GradCircle" }).click();
      await expect(dialog).toContainText("provisional");
      await expect(dialog).not.toContainText("MIT");
      await closeDetails(page);
    });

    test("The Lab shows completed work, credits and active research", async ({
      page,
    }) => {
      await page.goto("/projects");
      const completed = page.getByRole("region", { name: "Past projects" });
      const current = page.getByRole("region", { name: "Current projects" });
      await expect(completed.getByRole("button")).toHaveCount(5);
      await expect(current.getByRole("button")).toHaveCount(2);
      await checkImages(page);
      await completed.getByRole("button", { name: /YUVAi/ }).click();
      const dialog = page.getByRole("dialog");
      await expect(dialog).toContainText("International Finalists");
      await expect(dialog.getByRole("link")).toHaveCount(2);
      await closeDetails(page);
      await current.getByRole("button", { name: /Intelligent Design/ }).click();
      await expect(dialog).toContainText("Intended Patent Filing");
      await expect(dialog).toContainText("confidential");
      await closeDetails(page);
      await followCouncilLink(page);
    });
  });
}
