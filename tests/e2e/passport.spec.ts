import { expect, test } from "@playwright/test";
import { readFile } from "node:fs/promises";
import {
  decodePDFRawStream,
  PDFDocument,
  PDFName,
  PDFNumber,
  PDFRawStream,
} from "pdf-lib";

test("limits passport dates to the proposed campaign period", async ({
  page,
}) => {
  await page.goto("/?passport=kiosk", { waitUntil: "commit" });
  await page.getByRole("button", { name: "Robot", exact: true }).click();
  await page.getByRole("button", { name: "Dalej" }).click();

  const date = page.getByLabel("Data ekspedycji", { exact: true });
  await expect(date).toHaveAttribute("min", "2027-01-18");
  await expect(date).toHaveAttribute("max", "2027-02-28");
});

test("personalizes and downloads a private two-page passport, then resets", async ({
  page,
}, testInfo) => {
  const transfers: string[] = [];
  page.on("request", (request) => {
    if (
      request.method() !== "GET" ||
      /Łucja|lucja/i.test(decodeURI(request.url()))
    ) {
      transfers.push(request.url());
    }
  });
  await page.goto("/?passport=kiosk", { waitUntil: "commit" });
  await expect(
    page.getByRole("heading", { name: "Wybór portretu" }),
  ).toBeVisible({ timeout: 12_000 });
  const storageBefore = await page.evaluate(async () => ({
    local: Object.keys(localStorage),
    session: Object.keys(sessionStorage),
    databases: await indexedDB.databases(),
  }));
  await page.getByRole("button", { name: "Łazik marsjański" }).click();
  await page.getByRole("checkbox", { name: "Nałóż hełm astronauty" }).check();
  await page.getByLabel("Skala", { exact: true }).press("ArrowRight");
  await page.getByLabel("Położenie w pionie").press("ArrowUp");
  const background = page.getByLabel("Tło portretu");
  await expect(background).toHaveValue("original");
  await page.getByRole("button", { name: "Zresetuj kadr" }).click();
  await expect(page.getByLabel("Położenie w pionie")).toHaveValue("0");
  await expect(page.getByLabel("Skala", { exact: true })).toHaveValue("1");

  const portrait = page.getByRole("img", { name: "Wybrany portret" });
  const sample = (x: number, y: number) =>
    portrait.evaluate(
      (node: HTMLCanvasElement, point) =>
        Array.from(
          node.getContext("2d")!.getImageData(point.x, point.y, 1, 1).data,
        ).slice(0, 3),
      { x, y },
    );
  const originalCenter = await sample(180, 200);
  const originalEdge = await sample(91, 393);
  await background.selectOption("blurred");
  await expect.poll(() => sample(91, 393)).not.toEqual(originalEdge);
  expect(await sample(180, 200)).toEqual(originalCenter);
  const blurredCorner = await sample(23, 23);
  await background.selectOption("space");
  await expect.poll(() => sample(23, 23)).not.toEqual(blurredCorner);
  expect(await sample(180, 200)).toEqual(originalCenter);
  await page.getByLabel("Skala", { exact: true }).press("ArrowRight");
  await page.getByLabel("Położenie w pionie").press("ArrowUp");
  const zoom = await page.getByLabel("Skala", { exact: true }).inputValue();
  const vertical = await page.getByLabel("Położenie w pionie").inputValue();
  await page.getByRole("button", { name: "Dalej" }).click();
  const previewTab = page.getByRole("button", {
    name: "Podgląd paszportu",
    exact: true,
  });
  await previewTab.click();
  await expect(
    page.getByText("Wpisz imię lub pseudonim.", { exact: true }),
  ).toBeVisible();
  await page.getByLabel("Imię lub pseudonim").fill("Łucja Żółć");
  await previewTab.click();
  await expect(
    page.getByText("Wybierz prawidłową datę ekspedycji.", { exact: true }),
  ).toBeVisible();
  await page.getByLabel("Imię lub pseudonim").fill("Łucja Żółć");
  await expect(page.getByLabel("Data ekspedycji")).toHaveAttribute(
    "min",
    "2027-01-18",
  );
  await expect(page.getByLabel("Data ekspedycji")).toHaveAttribute(
    "max",
    "2027-02-28",
  );
  await page.getByLabel("Data ekspedycji").fill("2027-01-21");
  await page.getByRole("radio", { name: "Lodowy błękit" }).check();
  await expect(page.getByText("Łucja Żółć", { exact: true })).toBeVisible();
  await expect(page.getByText("21.01.2027", { exact: true })).toBeVisible();
  await previewTab.click();
  await expect(
    page.getByRole("heading", { name: "Podgląd paszportu" }),
  ).toBeFocused();
  await page.getByRole("button", { name: "Personalizacja" }).click();
  await expect(page.getByLabel("Imię lub pseudonim")).toHaveValue("Łucja Żółć");
  await expect(page.getByLabel("Data ekspedycji")).toHaveValue("2027-01-21");
  await page.getByRole("button", { name: "Wybór portretu" }).click();
  await expect(background).toHaveValue("space");
  await expect(page.getByLabel("Skala", { exact: true })).toHaveValue(zoom);
  await expect(page.getByLabel("Położenie w pionie")).toHaveValue(vertical);
  await expect(
    page.getByRole("checkbox", { name: "Nałóż hełm astronauty" }),
  ).toBeChecked();
  await previewTab.click();
  const previewEdge = await sample(23, 23);
  const previewCenter = await sample(180, 200);
  await page.getByRole("button", { name: "Okładki" }).click();
  await expect(
    page.getByAltText("Okładki paszportu z emblematem kopuł"),
  ).toBeVisible();
  await page.getByRole("button", { name: "Dalej" }).click();
  await page.getByRole("button", { name: "Przygotuj PDF" }).click();

  const printable = page.getByRole("link", { name: "Otwórz PDF do druku" });
  await expect(printable).toHaveAttribute("href", /^blob:/);
  const objectUrl = await printable.getAttribute("href");
  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("link", { name: "Pobierz PDF" }).click();
  const download = await downloadPromise;
  const document = testInfo.outputPath("passport-test.pdf");
  await download.saveAs(document);
  const pdf = await PDFDocument.load(await readFile(document));
  expect(pdf.getPageCount()).toBe(2);
  const embedded = pdf.context
    .enumerateIndirectObjects()
    .map(([, object]) => object)
    .find(
      (object): object is PDFRawStream =>
        object instanceof PDFRawStream &&
        object.dict.lookup(PDFName.of("Subtype")) === PDFName.of("Image") &&
        object.dict.lookup(PDFName.of("Width"), PDFNumber).asNumber() === 360 &&
        object.dict.lookup(PDFName.of("Height"), PDFNumber).asNumber() ===
          434 &&
        object.dict.lookup(PDFName.of("ColorSpace")) ===
          PDFName.of("DeviceRGB"),
    );
  expect(embedded).toBeDefined();
  const pixels = decodePDFRawStream(embedded!).decode();
  const pdfPixel = (x: number, y: number) =>
    Array.from(pixels.slice((y * 360 + x) * 3, (y * 360 + x) * 3 + 3));
  expect(pdfPixel(23, 23)).toEqual(previewEdge);
  expect(pdfPixel(180, 200)).toEqual(previewCenter);
  for (const sheet of pdf.getPages()) {
    expect((sheet.getWidth() * 25.4) / 72).toBeCloseTo(210, 0);
    expect((sheet.getHeight() * 25.4) / 72).toBeCloseTo(297, 0);
  }
  expect(pdf.catalog.getOrCreateViewerPreferences().getDuplex()).toBe(
    "DuplexFlipLongEdge",
  );
  expect(pdf.catalog.getOrCreateViewerPreferences().getPrintScaling()).toBe(
    "None",
  );
  expect(download.suggestedFilename()).toBe("paszport-odkrywcy.pdf");

  await page.getByRole("button", { name: "Stwórz kolejny paszport" }).click();
  await expect(
    page.getByRole("heading", { name: "Wybór portretu" }),
  ).toBeFocused();
  await expect(page.getByRole("button", { name: "Dalej" })).toBeDisabled();
  await expect(page.getByRole("img", { name: "Wybrany portret" })).toHaveCount(
    0,
  );
  expect(
    await page.evaluate(async (url) => {
      try {
        await fetch(url!);
        return false;
      } catch {
        return true;
      }
    }, objectUrl),
  ).toBe(true);
  await page.getByRole("button", { name: "Robot", exact: true }).click();
  await page.getByRole("button", { name: "Dalej" }).click();
  await expect(page.getByLabel("Imię lub pseudonim")).toHaveValue("");
  await expect(page.getByLabel("Data ekspedycji")).toHaveValue("");
  expect(
    await page.evaluate(async () => ({
      local: Object.keys(localStorage),
      session: Object.keys(sessionStorage),
      databases: await indexedDB.databases(),
    })),
  ).toEqual(storageBefore);
  expect(transfers).toEqual([]);
  expect(
    await page
      .locator("html")
      .evaluate((root) => root.scrollWidth === root.clientWidth),
  ).toBe(true);
});

test("handles refused camera access and invalid files, then accepts a local photo", async ({
  page,
}) => {
  let cameraCalls = 0;
  await page.exposeFunction("trackPassportCamera", () => {
    cameraCalls++;
  });
  await page.addInitScript(() => {
    Object.defineProperty(navigator.mediaDevices, "getUserMedia", {
      value: async () => {
        await (
          window as unknown as { trackPassportCamera: () => Promise<void> }
        ).trackPassportCamera();
        throw new DOMException("Test camera denial", "NotAllowedError");
      },
    });
  });
  await page.goto("/#paszport", { waitUntil: "commit" });
  await page.getByRole("button", { name: "Stwórz paszport" }).click();
  expect(cameraCalls).toBe(0);
  await page.getByRole("button", { name: "Włącz kamerę" }).click();
  await expect(
    page.getByRole("alert").filter({ hasText: "Brak zgody na kamerę" }),
  ).toBeVisible();
  expect(cameraCalls).toBe(1);

  const upload = page.getByLabel("Zdjęcie z urządzenia");
  await upload.setInputFiles({
    name: "wrong.txt",
    mimeType: "text/plain",
    buffer: Buffer.from("invalid"),
  });
  await expect(
    page.getByRole("alert").filter({ hasText: "do 12 MB" }),
  ).toBeVisible();
  await upload.setInputFiles("docs/passport/wnetrze.png");
  await expect(
    page.getByRole("img", { name: "Wybrany portret" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Usuń portret" }).click();
  await expect(page.getByRole("button", { name: "Dalej" })).toBeDisabled();
});

test("captures a synthetic camera portrait and stops the stream", async ({
  page,
}) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator.mediaDevices, "getUserMedia", {
      value: async () => {
        const canvas = document.createElement("canvas");
        canvas.width = canvas.height = 96;
        const ctx = canvas.getContext("2d")!;
        const video = canvas.captureStream(10);
        (
          window as unknown as { passportTestStream: MediaStream }
        ).passportTestStream = video;
        const frame = () => {
          if (!video.active) return;
          ctx.fillStyle = "#193451";
          ctx.fillRect(0, 0, 96, 96);
          requestAnimationFrame(frame);
        };
        frame();
        return video;
      },
    });
  });
  await page.goto("/?passport=kiosk");
  await page.getByRole("button", { name: "Włącz kamerę" }).click();
  await expect(
    page.getByText("Ustaw twarz w obrysie", { exact: false }),
  ).toBeVisible();
  await expect(page.locator(".passport-camera-guide")).toBeVisible();
  await page.getByRole("button", { name: "Zrób zdjęcie" }).click();
  await expect(page.locator(".passport-camera-guide")).toBeHidden();
  await expect(
    page.getByRole("img", { name: "Wybrany portret" }),
  ).toBeVisible();
  expect(
    await page.evaluate(
      () =>
        (window as unknown as { passportTestStream: MediaStream })
          .passportTestStream.active,
    ),
  ).toBe(false);
});

test("repositions the cropped portrait on both axes with a pointer", async ({
  page,
  isMobile,
  context,
}) => {
  await page.goto("/?passport=kiosk", { waitUntil: "commit" });
  await page.getByRole("button", { name: "Astronauta", exact: true }).click();
  await page.getByLabel("Skala", { exact: true }).press("End");
  const portrait = page.getByRole("img", { name: "Wybrany portret" });
  await portrait.scrollIntoViewIfNeeded();
  const box = (await portrait.boundingBox())!;
  const x = Math.round(box.x + box.width / 2);
  const y = Math.round(box.y + box.height / 2);
  if (isMobile) {
    const client = await context.newCDPSession(page);
    await client.send("Input.dispatchTouchEvent", {
      type: "touchStart",
      touchPoints: [{ x, y }],
    });
    await client.send("Input.dispatchTouchEvent", {
      type: "touchMove",
      touchPoints: [{ x: x + 24, y: y + 24 }],
    });
    await client.send("Input.dispatchTouchEvent", {
      type: "touchEnd",
      touchPoints: [],
    });
    await client.detach();
  } else {
    await page.mouse.move(x, y);
    await page.mouse.down();
    await page.mouse.move(x + 24, y + 24, { steps: 4 });
    await page.mouse.up();
  }
  await expect(page.getByLabel("Położenie w poziomie")).not.toHaveValue("0");
  await expect(page.getByLabel("Położenie w pionie")).not.toHaveValue("0");
});

test("enlarges the passport in a zoomable modal without resetting personalization", async ({
  page,
  isMobile,
}) => {
  if (isMobile) await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/?passport=kiosk", { waitUntil: "commit" });
  await page.getByRole("button", { name: "Astronauta", exact: true }).click();
  await page.getByLabel("Skala", { exact: true }).press("ArrowRight");
  await page.getByLabel("Położenie w pionie").press("ArrowUp");
  await page.getByLabel("Tło portretu").selectOption("space");
  await page.getByRole("checkbox", { name: "Nałóż hełm astronauty" }).check();
  await page.getByRole("button", { name: "Dalej" }).click();
  await page.getByLabel("Imię lub pseudonim").fill("Łucja Żółć");
  await page.getByLabel("Data ekspedycji").fill("2027-01-21");

  const trigger = page.getByRole("button", {
    name: "Powiększ podgląd paszportu",
  });
  const image = (node: HTMLCanvasElement) => node.toDataURL();
  const thumbnail = await trigger.locator("canvas").evaluate(image);
  await trigger.press("Enter");
  const modal = page.getByRole("dialog", {
    name: "Powiększony podgląd paszportu",
  });
  const close = modal.getByRole("button", { name: "Zamknij podgląd" });
  await expect(close).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(
    modal.getByRole("region", { name: "Dokument do przewijania" }),
  ).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(close).toBeFocused();
  await expect(modal.getByText("Łucja Żółć", { exact: true })).toBeVisible();
  await expect(modal.getByText("21.01.2027", { exact: true })).toBeVisible();
  await expect
    .poll(() => modal.locator("canvas").evaluate(image))
    .toBe(thumbnail);
  const initialWidth = (await modal.locator(".passport-sheet").boundingBox())!
    .width;
  await modal.getByRole("slider", { name: /Powiększenie/ }).press("End");
  await expect(modal.getByText("250%", { exact: true })).toBeVisible();
  expect(
    (await modal.locator(".passport-sheet").boundingBox())!.width,
  ).toBeGreaterThan(initialWidth * 2);
  await modal.getByRole("button", { name: "Okładki" }).click();
  await expect(
    modal.getByAltText("Okładki paszportu z emblematem kopuł"),
  ).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(modal).toBeHidden();
  await expect(trigger).toBeFocused();
  await expect(page.getByLabel("Imię lub pseudonim")).toHaveValue("Łucja Żółć");
  await expect(page.getByLabel("Data ekspedycji")).toHaveValue("2027-01-21");

  await page
    .getByRole("button", { name: "Podgląd paszportu", exact: true })
    .click();
  await page.getByRole("button", { name: "Okładki", exact: true }).click();
  await trigger.click();
  await expect(
    modal.getByAltText("Okładki paszportu z emblematem kopuł"),
  ).toBeVisible();
  await close.click();
  await expect(modal).toBeHidden();
  await expect(trigger).toBeFocused();
  await trigger.click();
  if (isMobile) await page.touchscreen.tap(3, 3);
  else await page.mouse.click(3, 3);
  await expect(modal).toBeHidden();
  await expect(trigger).toBeFocused();
});
