import { expect, test } from "@playwright/test";

test("opens the homepage and shows the campaign content", async ({ page }) => {
  const response = await page.goto("/", { waitUntil: "domcontentloaded" });
  expect(response?.status()).toBe(200);

  const main = page.getByRole("main");
  await expect(
    main.getByRole("heading", { name: "Ferie nie z tej planety", level: 1 }),
  ).toBeVisible();
  await expect(
    main.getByText("Alvernia Space Academy", { exact: true }),
  ).toBeVisible();
});

test("fits within the mobile viewport without horizontal scrolling", async ({
  page,
  isMobile,
}) => {
  test.skip(!isMobile, "Mobile viewport only");
  await page.goto("/", { waitUntil: "domcontentloaded" });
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

test("navigates to a section and opens its FAQ by keyboard", async ({
  page,
  isMobile,
}) => {
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const nav = page.getByRole("navigation", { name: "Nawigacja główna" });
  if (isMobile) {
    const menu = page.getByRole("button", { name: "Menu" });
    await menu.click();
    await expect(menu).toHaveAttribute("aria-expanded", "true");
    await nav.getByRole("link", { name: "Misje" }).focus();
    await page.keyboard.press("Escape");
    await expect(menu).toBeFocused();
    await expect(menu).toHaveAttribute("aria-expanded", "false");
    await menu.press("Enter");
  }
  await nav.getByRole("link", { name: "FAQ" }).click();
  await expect(page).toHaveURL(/#faq$/);
  const question = page.getByText("Czy trzeba wybrać godzinę?", {
    exact: true,
  });
  await question.focus();
  await question.press("Enter");
  await expect(
    page.getByText(/Dzień i godzinę wybierasz w kasie online/),
  ).toBeVisible();
});

test("keeps ticket counters independent and directs to the official checkout", async ({
  page,
}) => {
  await page.goto("/#ekspedycja", { waitUntil: "domcontentloaded" });
  const section = page.getByRole("region", {
    name: "Wybierz swoją ekspedycję.",
  });
  await section
    .getByRole("combobox", { name: "Pakiet", exact: true })
    .selectOption("marsAndCinema");
  await section.getByLabel("Planowany dzień wizyty").fill("2027-01-19");
  await section.getByText("Pokaż ważne informacje").click();
  await expect(section.getByText(/Pakiet zawiera jeden seans/)).toBeVisible();
  await section
    .getByRole("button", { name: "Zwiększ liczbę: Dzieci i młodzież szkolna" })
    .click();
  await expect(
    section.getByLabel("Liczba: Dzieci i młodzież szkolna"),
  ).toHaveText("1");
  await expect(section.getByLabel("Liczba: Studenci i doktoranci")).toHaveText(
    "0",
  );
  await expect(
    section.getByRole("link", { name: "Sprawdź terminy i ceny w kasie" }),
  ).toHaveAttribute("href", /^https:\/\/bilety\.alverniaplanet\.com\//);
});

test("hides the entire countdown at midnight in Warsaw", async ({ page }) => {
  await page.clock.install({ time: new Date("2027-01-17T22:59:50Z") });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const countdown = page.locator(".hero-countdown");
  await expect(countdown).toContainText("1 dzień");
  await page.clock.fastForward(10_000);
  await expect(countdown).toHaveCount(0);
});
