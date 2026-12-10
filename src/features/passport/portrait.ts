import { cropDimensions, portraitPixels, type Crop } from "./passport-data";

export type PortraitSource = HTMLImageElement | HTMLCanvasElement;
export const supportedPhotos = "image/jpeg,image/png,image/webp";
const maxPhotoBytes = 12 * 1024 * 1024;
const maxPhotoPixels = 32_000_000;
const retainedPhotoSide = 1600;

export async function decodeImage(url: string) {
  const image = new Image();
  image.src = url;
  await image.decode();
  return image;
}

export async function loadPhoto(file: File): Promise<PortraitSource> {
  if (
    !supportedPhotos.split(",").includes(file.type) ||
    !file.size ||
    file.size > maxPhotoBytes
  ) {
    throw new Error("Wybierz zdjęcie JPG, PNG lub WebP do 12 MB.");
  }

  const url = URL.createObjectURL(file);
  try {
    const source = await decodeImage(url).catch(() => {
      throw new Error("Nie udało się odczytać tego zdjęcia.");
    });
    const { naturalWidth: width, naturalHeight: height } = source;
    if (width * height > maxPhotoPixels) {
      throw new Error(
        "Zdjęcie ma ponad 32 megapiksele. Wybierz mniejszy plik.",
      );
    }
    const scale = retainedPhotoSide / Math.max(width, height);
    if (scale >= 1) return source;
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(width * scale));
    canvas.height = Math.max(1, Math.round(height * scale));
    const context = canvas.getContext("2d");
    if (!context) throw new Error("Nie udało się przygotować portretu.");
    context.drawImage(source, 0, 0, canvas.width, canvas.height);
    return canvas;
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

const portraitLayers = new WeakMap<
  HTMLCanvasElement,
  { foreground: HTMLCanvasElement; blur: HTMLCanvasElement }
>();
const stars = [
  [33, 53],
  [72, 116],
  [314, 75],
  [332, 167],
  [36, 308],
  [303, 358],
  [89, 396],
];

function drawSpace(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
) {
  const light = ctx.createLinearGradient(0, 0, width, height);
  light.addColorStop(0, "#0b1428");
  light.addColorStop(0.55, "#182b4b");
  light.addColorStop(1, "#101c36");
  ctx.fillStyle = light;
  ctx.fillRect(0, 0, width, height);
  ctx.fillStyle = "#b9d4ef70";
  for (const [x, y] of stars) {
    ctx.beginPath();
    ctx.arc(x, y, 1.4, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawMaskedPhoto(
  canvas: HTMLCanvasElement,
  ctx: CanvasRenderingContext2D,
  source: PortraitSource,
  bounds: ReturnType<typeof cropDimensions>,
  mode: Exclude<Crop["background"], "original">,
) {
  const { width, height } = portraitPixels;
  let layers = portraitLayers.get(canvas);
  if (!layers) {
    const foreground = document.createElement("canvas");
    foreground.width = width;
    foreground.height = height;
    const blur = document.createElement("canvas");
    blur.width = 24;
    blur.height = 29;
    layers = { foreground, blur };
    portraitLayers.set(canvas, layers);
  }
  const front = layers.foreground.getContext("2d");
  const soft = layers.blur.getContext("2d");
  if (!front || !soft) return;
  const { x, y, w, h } = bounds;
  if (mode === "space") {
    drawSpace(ctx, width, height);
  } else {
    // Scale down before upsampling so the effect also works without Canvas filter.
    const sx = layers.blur.width / width;
    const sy = layers.blur.height / height;
    soft.clearRect(0, 0, layers.blur.width, layers.blur.height);
    soft.drawImage(source, x * sx, y * sy, w * sx, h * sy);
    ctx.drawImage(layers.blur, 0, 0, width, height);
  }

  front.clearRect(0, 0, width, height);
  front.drawImage(source, x, y, w, h);
  front.save();
  front.globalCompositeOperation = "destination-in";
  front.translate(width / 2, height * 0.46);
  front.scale(150, 178);
  const mask = front.createRadialGradient(0, 0, 0, 0, 0, 1);
  mask.addColorStop(0, "#000");
  mask.addColorStop(mode === "space" ? 0.72 : 0.79, "#000");
  mask.addColorStop(1, "#0000");
  front.fillStyle = mask;
  front.fillRect(-2, -2, 4, 4);
  front.restore();
  ctx.drawImage(layers.foreground, 0, 0);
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
  if (crop.background === "original") {
    ctx.drawImage(source, bounds.x, bounds.y, bounds.w, bounds.h);
  } else {
    drawMaskedPhoto(canvas, ctx, source, bounds, crop.background);
  }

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
