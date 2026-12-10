import Image from "next/image";
import { Upload } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { PassportCamera } from "./camera";
import {
  avatars,
  cropDimensions,
  initialCrop,
  passportAssets,
  portraitPixels,
  portraitBackgrounds,
  type Crop,
} from "./passport-data";
import { PortraitCanvas } from "./passport-preview";
import {
  decodeImage,
  loadPhoto,
  portraitSourceSize,
  supportedPhotos,
  type PortraitSource,
} from "./portrait";

export function PortraitStep({
  source,
  crop,
  helmet,
  avatar,
  onSource,
  onCrop,
  onHelmet,
}: {
  source: PortraitSource | null;
  crop: Crop;
  helmet: boolean;
  avatar: string;
  onSource: (source: PortraitSource | null, avatar?: string) => void;
  onCrop: (crop: Crop) => void;
  onHelmet: (helmet: boolean) => void;
}) {
  const [error, setError] = useState("");
  const [cameraKey, setCameraKey] = useState(0);
  const job = useRef(0);
  const drag = useRef<{ id: number; x: number; y: number; crop: Crop } | null>(
    null,
  );
  useEffect(
    () => () => {
      job.current++;
    },
    [],
  );

  function choose(action: () => Promise<PortraitSource>, avatarId = "") {
    const id = ++job.current;
    setError("");
    setCameraKey((key) => key + 1);
    void action().then(
      (portrait) => {
        if (job.current === id) onSource(portrait, avatarId);
      },
      (reason: unknown) => {
        if (job.current === id)
          setError(
            reason instanceof Error && !avatarId
              ? reason.message
              : "Nie udało się wczytać awatara. Spróbuj ponownie.",
          );
      },
    );
  }

  return (
    <div className="passport-step-grid">
      <div>
        <p>Dodaj zdjęcie lub wybierz postać, która wyruszy na misję z Tobą.</p>
        <div className="passport-source">
          <label className="field">
            <span>
              <Upload size={16} aria-hidden="true" /> Zdjęcie z urządzenia
            </span>
            <input
              type="file"
              accept={supportedPhotos}
              onChange={(event) => {
                const file = event.currentTarget.files?.[0];
                event.currentTarget.value = "";
                if (file) choose(() => loadPhoto(file));
              }}
            />
          </label>
          <PassportCamera
            key={cameraKey}
            onCapture={(photo) => {
              job.current++;
              setError("");
              onSource(photo);
            }}
          />
        </div>
        <fieldset className="passport-avatar-field">
          <legend>Lub wybierz awatar</legend>
          <div className="passport-avatars">
            {avatars.map(({ id, label }) => (
              <button
                type="button"
                key={id}
                aria-pressed={avatar === id}
                onClick={() =>
                  choose(() => decodeImage(`${passportAssets}/${id}.svg`), id)
                }
              >
                <Image
                  unoptimized
                  alt=""
                  width={54}
                  height={65}
                  src={`${passportAssets}/${id}.svg`}
                />
                {label}
              </button>
            ))}
          </div>
        </fieldset>
        {error && (
          <p className="passport-error" role="alert">
            {error}
          </p>
        )}
      </div>
      {source && (
        <div className="passport-crop">
          <div>
            <PortraitCanvas
              className="passport-drag-portrait"
              source={source}
              crop={crop}
              helmet={helmet}
              onPointerDown={(event) => {
                if (!event.isPrimary || event.button !== 0) return;
                event.currentTarget.setPointerCapture(event.pointerId);
                drag.current = {
                  id: event.pointerId,
                  x: event.clientX,
                  y: event.clientY,
                  crop,
                };
              }}
              onPointerMove={(event) => {
                const start = drag.current;
                if (!start || start.id !== event.pointerId) return;
                const view = event.currentTarget.getBoundingClientRect();
                const size = portraitSourceSize(source);
                const bounds = cropDimensions(
                  size.width,
                  size.height,
                  start.crop,
                );
                const toAxis = (
                  delta: number,
                  available: number,
                  initial: number,
                ) =>
                  available < 1
                    ? initial
                    : Math.max(
                        -100,
                        Math.min(
                          100,
                          Math.round(initial + (200 * delta) / available),
                        ),
                      );
                onCrop({
                  ...start.crop,
                  x: toAxis(
                    ((event.clientX - start.x) * portraitPixels.width) /
                      view.width,
                    bounds.w - portraitPixels.width,
                    start.crop.x,
                  ),
                  y: toAxis(
                    ((event.clientY - start.y) * portraitPixels.height) /
                      view.height,
                    bounds.h - portraitPixels.height,
                    start.crop.y,
                  ),
                });
              }}
              onLostPointerCapture={() => {
                drag.current = null;
              }}
            />
            <p className="form-note">
              Powiększ i przeciągnij portret lub użyj suwaków.
            </p>
          </div>
          <div className="passport-sliders">
            <label className="field">
              Skala
              <input
                type="range"
                min="1"
                max="3"
                step="0.05"
                value={crop.zoom}
                onChange={(e) =>
                  onCrop({ ...crop, zoom: Number(e.target.value) })
                }
              />
            </label>
            <label className="field">
              Położenie w poziomie
              <input
                type="range"
                min="-100"
                max="100"
                step="1"
                value={crop.x}
                onChange={(e) => onCrop({ ...crop, x: Number(e.target.value) })}
              />
            </label>
            <label className="field">
              Położenie w pionie
              <input
                type="range"
                min="-100"
                max="100"
                step="1"
                value={crop.y}
                onChange={(e) => onCrop({ ...crop, y: Number(e.target.value) })}
              />
            </label>
            <label className="passport-check">
              <input
                type="checkbox"
                checked={helmet}
                onChange={(event) => onHelmet(event.target.checked)}
              />{" "}
              Nałóż hełm astronauty
            </label>
            <label className="field">
              Tło portretu
              <select
                value={crop.background}
                onChange={(event) => {
                  const background = portraitBackgrounds.find(
                    ({ id }) => id === event.target.value,
                  );
                  if (background)
                    onCrop({ ...crop, background: background.id });
                }}
              >
                {portraitBackgrounds.map(({ id, label }) => (
                  <option key={id} value={id}>
                    {label}
                  </option>
                ))}
              </select>
            </label>
            <button
              type="button"
              className="action action--outline"
              onClick={() =>
                onCrop({
                  ...initialCrop,
                  background: crop.background,
                })
              }
            >
              Zresetuj kadr
            </button>
            <button
              type="button"
              className="action action--inline"
              onClick={() => {
                job.current++;
                onSource(null);
              }}
            >
              Usuń portret
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
