import { expect, test } from "@playwright/test";

test.describe("Kanban MVP", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    await expect(page.getByTestId("board-columns")).toBeVisible({
      timeout: 20_000,
    });
  });

  test("loads seeded board", async ({ page }) => {
    await expect(
      page.getByRole("heading", { name: "Kanban", exact: true }),
    ).toBeVisible();
    await expect(page.getByText("Design board layout")).toBeVisible();
    await expect(page.getByTestId("column-col-1")).toBeVisible();
  });

  test("adds a card to To Do", async ({ page }) => {
    const col = page.getByTestId("column-col-1");
    await col.getByRole("button", { name: "+ Add card" }).click();
    await col.getByPlaceholder("Card title").fill("E2E card");
    await col.getByPlaceholder("Optional details").fill("From Playwright");
    await col.getByRole("button", { name: "Add card", exact: true }).click();
    await expect(page.getByText("E2E card")).toBeVisible();
  });

  test("renames a column", async ({ page }) => {
    const col = page.getByTestId("column-col-1");
    await col.getByRole("button", { name: /To Do/ }).click();
    await col.getByLabel("Column title").fill("Sprint");
    await col.getByRole("button", { name: "Save" }).click();
    await expect(col.getByRole("button", { name: /Sprint/ })).toBeVisible();
  });

  test("edits a card", async ({ page }) => {
    const card = page.getByTestId("card-card-2");
    await card.hover();
    await card.getByTestId("card-edit-card-2").click();
    await card.getByLabel("Card title").fill("Edited title");
    await card.getByLabel("Card details").fill("Edited details");
    await card.getByRole("button", { name: "Save" }).click();
    await expect(page.getByText("Edited title")).toBeVisible();
    await expect(page.getByText("Edited details")).toBeVisible();
  });

  test("deletes a card", async ({ page }) => {
    const card = page.getByTestId("card-card-1");
    await card.hover();
    await card
      .getByRole("button", { name: /Delete Design board layout/i })
      .click();
    await expect(page.getByText("Design board layout")).toHaveCount(0);
  });

  test("drags a card to another column", async ({ page }) => {
    const handle = page.getByTestId("card-card-2");
    const dropZone = page.getByTestId("column-drop-col-2");
    await handle.scrollIntoViewIfNeeded();
    await dropZone.scrollIntoViewIfNeeded();
    const hBox = await handle.boundingBox();
    const dBox = await dropZone.boundingBox();
    if (!hBox || !dBox) throw new Error("missing bounding box");
    await page.mouse.move(hBox.x + hBox.width / 2, hBox.y + hBox.height / 2);
    await page.mouse.down();
    await page.mouse.move(dBox.x + dBox.width / 2, dBox.y + 40, { steps: 12 });
    await page.mouse.up();
    await expect(
      page.getByTestId("column-col-2").getByText("Set up drag and drop"),
    ).toBeVisible({ timeout: 10_000 });
  });
});
