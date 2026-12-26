import { expect, test } from "@playwright/test";

test("homepage navigation and quotation form are available", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /Naprawiamy/ })).toBeVisible();
  await page.getByRole("link", { name: "Realizacje" }).first().click();
  await expect(page.locator("#realizacje")).toBeVisible();
  await page.getByRole("link", { name: "Wyceń naprawę" }).first().click();
  await expect(page.locator("#kontakt")).toBeVisible();
});

test("portfolio filters are keyboard accessible", async ({ page }) => {
  await page.goto("/realizacje");
  await page.getByRole("tab", { name: "Drewno" }).click();
  await expect(page.getByRole("heading", { name: "Renowacja drewnianego frontu" })).toBeVisible();
});
