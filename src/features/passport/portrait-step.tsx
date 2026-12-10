import Image from "next/image";
import { Upload } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { PassportCamera } from "./camera";
import { avatars, passportAssets, type Crop } from "./passport-data";
import { PortraitCanvas } from "./passport-preview";
import {
  decodeImage,
  loadPhoto,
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
          <PortraitCanvas source={source} crop={crop} helmet={helmet} />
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
