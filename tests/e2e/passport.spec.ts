import { expect, test } from "@playwright/test";
import { readFile } from "node:fs/promises";
import { PDFDocument } from "pdf-lib";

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
  ).toBeVisible();
  const storageBefore = await page.evaluate(async () => ({
    local: Object.keys(localStorage),
    session: Object.keys(sessionStorage),
    databases: await indexedDB.databases(),
  }));
  await page.getByRole("button", { name: "Łazik marsjański" }).click();
  await page.getByRole("checkbox", { name: "Nałóż hełm astronauty" }).check();
  await page.getByLabel("Skala", { exact: true }).press("ArrowRight");
  await page.getByLabel("Położenie w pionie").press("ArrowUp");
  await page.getByRole("checkbox", { name: "Kosmiczne tło" }).check();
  await page.getByRole("button", { name: "Zresetuj kadr" }).click();
  await expect(page.getByLabel("Położenie w pionie")).toHaveValue("0");
  await expect(page.getByLabel("Skala", { exact: true })).toHaveValue("1");
  await expect(
    page.getByRole("checkbox", { name: "Kosmiczne tło" }),
  ).toBeChecked();
  const portrait = page.getByRole("img", { name: "Wybrany portret" });
  await expect
    .poll(() =>
      portrait.evaluate((node: HTMLCanvasElement) =>
        Array.from(node.getContext("2d")!.getImageData(23, 23, 1, 1).data),
      ),
    )
    .toEqual([19, 32, 57, 255]);
  await page.getByRole("button", { name: "Dalej" }).click();

  await page.getByLabel("Imię lub pseudonim").fill("Łucja Żółć");
  await page.getByLabel("Data ekspedycji").fill("2027-01-21");
  await page.getByRole("radio", { name: "Lodowy błękit" }).check();
  await expect(page.getByText("Łucja Żółć", { exact: true })).toBeVisible();
  await expect(page.getByText("21.01.2027", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Dalej" }).click();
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
