import { expect, test } from "@playwright/test";

test("scrubs the mission route and removes motion when the system preference changes", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/", { waitUntil: "commit" });
  const route = page.locator(".mission-route-progress");
  const initial = await route.evaluate(
    (node) => getComputedStyle(node).transform,
  );
  await page.locator(".mission--mars").scrollIntoViewIfNeeded();
  await expect
    .poll(() => route.evaluate((node) => getComputedStyle(node).transform))
    .not.toBe(initial);

  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(route).not.toHaveAttribute("style", /transform/);
  await expect(page.locator(".hero-picture")).not.toHaveAttribute(
    "style",
    /transform/,
  );
  await expect(page.locator("html")).toHaveCSS("scroll-behavior", "auto");
});

test("reduced motion keeps deep links and quickly toggled disclosures usable", async ({
  page,
  isMobile,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#ekspedycja", { waitUntil: "commit" });
  await expect(page.locator(".hero-picture")).not.toHaveAttribute(
    "style",
    /transform/,
  );
  const disclosure = page.getByText("Ważne informacje o wizycie");
  await disclosure.focus();
  await disclosure.press("Enter");
  await disclosure.press("Enter");
  await disclosure.press("Enter");
  await expect(disclosure.locator("..")).toHaveAttribute("open", "");
  await expect(disclosure.locator("..").locator("p").last()).toHaveCSS(
    "animation-name",
    "none",
  );
  if (isMobile) {
    const menu = page.getByRole("button", { name: "Menu" });
    await menu.click();
    await menu.press("Escape");
    await menu.click();
    await expect(menu).toHaveAttribute("aria-expanded", "true");
    await expect(page.locator(".mobile-menu-links")).toHaveCSS(
      "transform",
      "none",
    );
    await menu.press("Escape");
    await expect(menu).toBeFocused();
  }
});

test("renders readable sections without JavaScript", async ({ browser }) => {
  const page = await browser.newPage({ javaScriptEnabled: false });
  try {
    await page.goto("/");
    await expect(
      page.getByRole("heading", { name: "Ferie nie z tej planety" }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Wybierz swoją ekspedycję" }),
    ).toBeVisible();
    await expect(page.locator(".closing a")).toBeVisible();
  } finally {
    await page.close();
  }
});
