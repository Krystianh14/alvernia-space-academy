import { campaignTiming } from "@/data/offer";

export const passportAssets = "/passport";

export const avatars = [
  { id: "astronaut", label: "Astronauta" },
  { id: "robot", label: "Robot" },
  { id: "rover", label: "Łazik marsjański" },
] as const;

export const themes = {
  orbit: { label: "Złota orbita", accent: "#9b5b13", ink: "#563312" },
  ice: { label: "Lodowy błękit", accent: "#25778d", ink: "#154d61" },
  mars: { label: "Marsjańska miedź", accent: "#ad4b38", ink: "#72302a" },
} as const;

export type ThemeId = keyof typeof themes;
export type PassportDetails = { name: string; date: string; theme: ThemeId };

export const portraitPixels = { width: 360, height: 434 };
export const portraitBackgrounds = [
  { id: "original", label: "Oryginalne" },
  { id: "blurred", label: "Rozmyte" },
  { id: "space", label: "Kosmiczne" },
] as const;

export const initialCrop = {
  zoom: 1,
  x: 0,
  y: 0,
  background: "original" as (typeof portraitBackgrounds)[number]["id"],
};
export type Crop = typeof initialCrop;

// Normalized coordinates on the approved A4 interior proof, top-left origin.
export const sheetFields = {
  portrait: { x: 83 / 506, y: 250 / 716, w: 87 / 506, h: 105 / 716 },
  name: { x: 29 / 506, y: 380 / 716, w: 195 / 506, h: 25 / 716 },
  date: { x: 29 / 506, y: 431 / 716, w: 195 / 506, h: 25 / 716 },
};

export function normalizeName(value: string) {
  return value.normalize("NFC").trim().replace(/ +/g, " ");
}

export function validName(value: string) {
  return (
    /^[\p{Script=Latin}\p{M}0-9 .’'\-]{1,36}$/u.test(value) &&
    /[\p{Script=Latin}0-9]/u.test(value)
  );
}

export function formatExpeditionDate(date: string): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return "";
  const time = new Date(`${date}T00:00:00Z`);
  if (
    !Number.isFinite(time.getTime()) ||
    time.toISOString().slice(0, 10) !== date ||
    date < "1900-01-01"
  )
    return "";
  if (date < campaignTiming.startDate || date > campaignTiming.endDate)
    return "";
  const [year, month, day] = date.split("-");
  return `${day}.${month}.${year}`;
}

export function cropDimensions(
  width: number,
  height: number,
  crop: Pick<Crop, "zoom" | "x" | "y">,
) {
  const scale =
    Math.max(portraitPixels.width / width, portraitPixels.height / height) *
    crop.zoom;
  const w = width * scale;
  const h = height * scale;
  return {
    w,
    h,
    x: ((portraitPixels.width - w) * (1 - crop.x / 100)) / 2,
    y: ((portraitPixels.height - h) * (1 - crop.y / 100)) / 2,
  };
}
