import { cropDimensions, portraitPixels, type Crop } from "./passport-data";

export type PortraitSource = HTMLImageElement | HTMLCanvasElement;
export const supportedPhotos = "image/jpeg,image/png,image/webp";
const maxPhotoBytes = 12 * 1024 * 1024;

export async function decodeImage(url: string) {
  const image = new Image();
  image.src = url;
  await image.decode();
  return image;
}

export async function loadPhoto(file: File) {
  if (
    !supportedPhotos.split(",").includes(file.type) ||
    !file.size ||
    file.size > maxPhotoBytes
  ) {
    throw new Error("Wybierz zdjęcie JPG, PNG lub WebP do 12 MB.");
  }

  const url = URL.createObjectURL(file);
  try {
    try {
      return await decodeImage(url);
    } catch {
      throw new Error("Nie udało się odczytać tego zdjęcia.");
    }
  } finally {
    URL.revokeObjectURL(url);
  }
}

export function capturePortrait(video: HTMLVideoElement) {
  const canvas = document.createElement("canvas");
  const scale = Math.min(
    1,
    1200 / Math.max(video.videoWidth, video.videoHeight),
  );
  canvas.width = Math.round(video.videoWidth * scale);
  canvas.height = Math.round(video.videoHeight * scale);
  canvas.getContext("2d")?.drawImage(video, 0, 0, canvas.width, canvas.height);
  return canvas;
}

export function portraitSourceSize(source: PortraitSource) {
  return source instanceof HTMLImageElement
    ? { width: source.naturalWidth, height: source.naturalHeight }
    : { width: source.width, height: source.height };
}

export function drawPortrait(
  canvas: HTMLCanvasElement,
  source: PortraitSource,
  crop: Crop,
  helmet: boolean,
) {
  const { width, height } = portraitPixels;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Nie udało się przygotować portretu.");
  const size = portraitSourceSize(source);
  const bounds = cropDimensions(size.width, size.height, crop);

  ctx.clearRect(0, 0, width, height);
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(0, 0, width, height, 17);
  ctx.clip();
  ctx.fillStyle = "#132039";
  ctx.fillRect(0, 0, width, height);
  ctx.save();
  if (crop.spaceBackground) {
    ctx.beginPath();
    ctx.ellipse(width / 2, height * 0.46, 135, 159, 0, 0, Math.PI * 2);
    ctx.clip();
  }
  ctx.drawImage(source, bounds.x, bounds.y, bounds.w, bounds.h);
  ctx.restore();

  if (helmet) {
    ctx.translate(width / 2, height * 0.46);
    ctx.beginPath();
    ctx.ellipse(0, 0, 154, 179, 0, 0, Math.PI * 2);
    ctx.strokeStyle = "#142237";
    ctx.lineWidth = 31;
    ctx.stroke();
    ctx.strokeStyle = "#dfe8f3";
    ctx.lineWidth = 22;
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(0, 0, 137, 161, 0, Math.PI * 1.17, Math.PI * 1.62);
    ctx.strokeStyle = "#86d8ef";
    ctx.lineWidth = 5;
    ctx.stroke();
    ctx.fillStyle = "#e7b76a";
    ctx.fillRect(-168, -23, 16, 54);
    ctx.fillRect(152, -23, 16, 54);
  }
  ctx.restore();
}
