import fontkit from "@pdf-lib/fontkit";
import { Duplex, PDFDocument, PrintScaling, rgb } from "pdf-lib";
import {
  formatExpeditionDate,
  normalizeName,
  passportAssets,
  sheetFields,
  themes,
  validName,
  type PassportDetails,
} from "./passport-data";

function hexColor(hex: string) {
  const value = Number.parseInt(hex.slice(1), 16);
  return rgb(
    (value >> 16) / 255,
    ((value >> 8) & 255) / 255,
    (value & 255) / 255,
  );
}

export async function personalizePdf(
  template: ArrayBuffer,
  fontBytes: ArrayBuffer,
  portrait: Uint8Array,
  details: PassportDetails,
) {
  const name = normalizeName(details.name);
  const date = formatExpeditionDate(details.date);
  if (!validName(name) || !date)
    throw new Error("Sprawdź imię i datę ekspedycji.");

  const pdf = await PDFDocument.load(template);
  pdf.registerFontkit(fontkit);
  const font = await pdf.embedFont(fontBytes, { subset: true });
  const image = await pdf.embedPng(portrait);
  const page = pdf.getPage(1);
  const { width, height } = page.getSize();
  const theme = themes[details.theme];
  const photo = sheetFields.portrait;

  page.drawImage(image, {
    x: photo.x * width,
    y: (1 - photo.y - photo.h) * height,
    width: photo.w * width,
    height: photo.h * height,
  });

  for (const [field, value] of [
    [sheetFields.name, name],
    [sheetFields.date, date],
  ] as const) {
    const maxWidth = field.w * width - 18;
    const size = Math.min(
      12,
      (12 * maxWidth) / font.widthOfTextAtSize(value, 12),
    );
    page.drawText(value, {
      x: field.x * width + 9,
      y: (1 - field.y - field.h / 2) * height - size * 0.29,
      size,
      font,
      color: hexColor(theme.ink),
    });
  }

  const preferences = pdf.catalog.getOrCreateViewerPreferences();
  preferences.setDuplex(Duplex.DuplexFlipLongEdge);
  preferences.setPrintScaling(PrintScaling.None);
  pdf.setTitle("Paszport odkrywcy — Alvernia Space Academy");
  return pdf.save();
}

async function readAsset(name: string) {
  const response = await fetch(`${passportAssets}/${name}`);
  if (!response.ok)
    throw new Error("Nie udało się wczytać szablonu paszportu.");
  return response.arrayBuffer();
}

export async function createPassportPdf(
  portrait: HTMLCanvasElement,
  details: PassportDetails,
) {
  const blob = await new Promise<Blob>((resolve, reject) => {
    portrait.toBlob(
      (result) =>
        result
          ? resolve(result)
          : reject(new Error("Nie udało się zapisać portretu.")),
      "image/png",
    );
  });
  const [template, font, png] = await Promise.all([
    readAsset("Paszport_odkrywcy_A4.pdf"),
    readAsset("IBM-Plex-Mono-Regular.ttf"),
    blob.arrayBuffer(),
  ]);
  const bytes = await personalizePdf(
    template,
    font,
    new Uint8Array(png),
    details,
  );
  return new Blob([new Uint8Array(bytes)], { type: "application/pdf" });
}
