import { expect, test } from "@playwright/test";

test("opens the homepage and shows the campaign content", async ({ page }) => {
  const response = await page.goto("/");
  expect(response?.status()).toBe(200);

  const main = page.getByRole("main");
  await expect(
    main.getByRole("heading", { name: "Ferie nie z tej planety", level: 1 }),
  ).toBeVisible();
  await expect(main.getByText("ALVERNIA SPACE ACADEMY")).toBeVisible();
});

test("fits within the mobile viewport without horizontal scrolling", async ({
  page,
  isMobile,
}) => {
  test.skip(!isMobile, "Mobile viewport only");
  await page.goto("/");
  await expect(page.getByRole("main")).toBeVisible();

  const { scrollWidth, clientWidth } = await page
    .locator("html")
    .evaluate((element) => ({
      scrollWidth: element.scrollWidth,
      clientWidth: element.clientWidth,
    }));
  expect(clientWidth).toBe(320);
  expect(scrollWidth).toBeLessThanOrEqual(clientWidth);
});
