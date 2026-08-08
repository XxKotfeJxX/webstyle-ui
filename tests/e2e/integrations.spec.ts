import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

async function expectNoAccessibilityViolations(page: Page): Promise<void> {
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations).toEqual([]);
}

test("playground exercises theme, custom elements, and keyboard dismissal", async ({ page }) => {
  await page.goto("http://127.0.0.1:4173");
  await expect(page.getByRole("heading", { name: "Component playground" })).toBeVisible();

  await page.getByRole("button", { name: "Use dark theme" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-ui-theme", "dark");

  await page.getByRole("button", { name: "Open playground modal" }).click();
  await expect(page.getByRole("dialog", { name: "Playground modal" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog", { name: "Playground modal" })).toBeHidden();

  await expectNoAccessibilityViolations(page);
});

test("vanilla example enhances declarative markup", async ({ page }) => {
  await page.goto("http://127.0.0.1:4174");
  await expect(page.getByRole("heading", { name: "Vanilla integration" })).toBeVisible();
  await page.getByRole("button", { name: "Open vanilla modal" }).click();
  await expect(page.getByRole("dialog", { name: "Vanilla modal" })).toBeVisible();
  await page.locator("[data-ui-modal-close]").click();
  await expect(page.getByRole("dialog", { name: "Vanilla modal" })).toBeHidden();
  await expectNoAccessibilityViolations(page);
});

test("React adapter renders interactive components", async ({ page }) => {
  await page.goto("http://127.0.0.1:4175");
  await expect(page.getByRole("heading", { name: "React integration" })).toBeVisible();
  const primitiveTab = page.getByRole("tab", { name: "Primitives" });
  await primitiveTab.focus();
  await primitiveTab.press("ArrowRight");
  await expect(page.getByRole("tab", { name: "Behavior" })).toHaveAttribute(
    "aria-selected",
    "true",
  );
  await expect(
    page.getByText("Interactive adapters share framework-neutral controllers."),
  ).toBeVisible();
  await page.getByRole("button", { name: "Open React modal" }).click();
  await expect(page.getByRole("dialog", { name: "React modal" })).toBeVisible();
  await page.getByRole("button", { name: "Close React modal" }).click();
  await expect(page.getByRole("dialog", { name: "React modal" })).toBeHidden();
  await expectNoAccessibilityViolations(page);
});
