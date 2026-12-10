import { expect, test } from "@playwright/test";
import { officialBookingUrl } from "../../src/data/offer";

test("recommends an age-compatible plan and transfers its package into the calculator", async ({
  page,
}) => {
  await page.goto("/#planer", { waitUntil: "domcontentloaded" });
  const planner = page.getByRole("region", {
    name: "Ułóż plan dla swojej załogi",
  });
  const age = planner.getByRole("combobox", {
    name: "Wiek najmłodszego uczestnika",
  });
  await planner
    .getByRole("combobox", { name: "Ile macie czasu?" })
    .selectOption("60");
  await age.selectOption("under-3");
  await planner.getByRole("button", { name: "Pokaż plan wizyty" }).click();
  await expect(planner.locator("#planner-interest-error")).toBeVisible();
  await planner.getByRole("checkbox", { name: "Kosmos" }).check();
  await expect(
    planner
      .locator(".form-feedback")
      .filter({ hasText: /Nie znaleźliśmy planu/ }),
  ).toBeVisible();

  await age.selectOption("3-7");
  await expect(
    planner.getByRole("heading", { name: "Kino 360°" }),
  ).toBeVisible();
  await expect(
    planner.getByRole("list", { name: "Orientacyjna kolejność atrakcji" }),
  ).toContainText("Kino 360°");
  await expect(planner.getByText("Orientacyjny czas: 30 min.")).toBeVisible();
  await planner
    .getByRole("link", { name: "Przenieś pakiet do kalkulatora" })
    .click();
  await expect(page).toHaveURL(/#ekspedycja$/);

  const expedition = page.getByRole("region", {
    name: "Wybierz swoją ekspedycję.",
  });
  await expect(
    expedition.getByRole("combobox", { name: "Pakiet", exact: true }),
  ).toHaveValue("cinema");
  const date = expedition.getByLabel("Planowany dzień wizyty");
  await expect(date).toHaveAttribute("min", "2027-01-18");
  await expect(date).toHaveAttribute("max", "2027-02-28");
  await date.fill("2027-01-17");
  await expect(date).toHaveAttribute("aria-invalid", "true");
  await date.fill("2027-01-19");
  await expedition
    .getByRole("button", { name: "Zwiększ liczbę: Bilet normalny" })
    .click();
  await expedition
    .getByRole("button", { name: "Zwiększ liczbę: Dzieci i młodzież szkolna" })
    .click();
  await expect(
    expedition.getByRole("heading", { name: "137 zł" }),
  ).toBeVisible();
  await expect(expedition.locator(".ticket-total")).toHaveText("Uczestnicy: 3");

  const checkout = expedition.getByRole("link", {
    name: "Sprawdź terminy i ceny w kasie",
  });
  await expect(checkout).toHaveAttribute("href", officialBookingUrl);
  await page.route(officialBookingUrl, (route) =>
    route.fulfill({ status: 200, body: "Kasa biletowa" }),
  );
  await checkout.click();
  await expect(page).toHaveURL(officialBookingUrl);
});

test("clears forbidden participants and only displays applicable reference rates when the total is unknown", async ({
  page,
  isMobile,
}) => {
  await page.goto("/#ekspedycja", { waitUntil: "domcontentloaded" });
  const expedition = page.getByRole("region", {
    name: "Wybierz swoją ekspedycję.",
  });
  const product = expedition.getByRole("combobox", {
    name: "Pakiet",
    exact: true,
  });
  const date = expedition.getByLabel("Planowany dzień wizyty");
  await product.selectOption("filmworld");
  await date.fill("2027-01-18");
  await expedition
    .getByRole("button", { name: "Zwiększ liczbę: Dzieci poniżej 3 lat" })
    .click();
  await expect(expedition.locator(".ticket-total")).toHaveText("Uczestnicy: 2");

  await product.selectOption("marsAndCinema");
  await expect(
    expedition.getByRole("button", {
      name: "Zwiększ liczbę: Dzieci poniżej 3 lat",
    }),
  ).toHaveCount(0);
  await expect(
    expedition.getByText(
      "Usunięto z kalkulacji uczestników poniżej 3 lat: 1.",
      { exact: true },
    ),
  ).toBeVisible();
  await expect(expedition.locator(".ticket-total")).toHaveText("Uczestnicy: 1");
  await expect(
    expedition.getByRole("heading", { name: "Sprawdź cenę w kasie" }),
  ).toBeVisible();
  await expect(expedition.getByText("139 zł / os.")).toBeVisible();
  await date.fill("2027-01-22");
  await expect(expedition.getByText("159 zł / os.")).toBeVisible();
  await expect(expedition.getByText("139 zł / os.")).toHaveCount(0);

  await product.selectOption("filmworld");
  await expect(
    expedition.getByLabel("Liczba: Dzieci poniżej 3 lat"),
  ).toHaveText("0");

  if (isMobile) {
    await expedition
      .getByText("Uprawnienia do ulg i bezpłatnego wstępu")
      .click();
    expect(
      await page.locator("html").evaluate((element) => element.scrollWidth),
    ).toBe(320);
  }
});

test("shows standalone prices and compact practical conditions for an unpriced bundle", async ({
  page,
}) => {
  await page.goto("/#ekspedycja", { waitUntil: "domcontentloaded" });
  const product = page.getByRole("combobox", { name: "Pakiet", exact: true });
  await product.selectOption("filmworldAndCinema");
  await page.getByLabel("Planowany dzień wizyty").fill("2027-01-19");
  await expect(
    page.getByRole("heading", { name: "Sprawdź cenę w kasie" }),
  ).toBeVisible();
  await expect(
    page.getByText(/Normalny: 49\s+zł · Ulgowy: 39\s+zł/),
  ).toBeVisible();
  await expect(
    page.getByText(/Normalny: 79\s+zł · Ulgowy: 69\s+zł/),
  ).toBeVisible();
  await expect(page.locator("#expedition-date-range")).toHaveCount(0);

  const disclosure = page.getByText("Pokaż ważne informacje");
  const conditions = page.getByText(/Pakiet zawiera jeden seans Kina 360/);
  await expect(conditions).toBeHidden();
  await disclosure.focus();
  await disclosure.press("Enter");
  await expect(conditions).toBeVisible();
  expect(
    await page.locator("html").evaluate((element) => element.scrollWidth),
  ).toBe(await page.locator("html").evaluate((element) => element.clientWidth));
});
