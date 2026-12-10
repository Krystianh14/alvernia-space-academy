import Image from "next/image";
import { useEffect, useRef, type PointerEventHandler } from "react";
import {
  formatExpeditionDate,
  normalizeName,
  passportAssets,
  portraitPixels,
  sheetFields,
  themes,
  type Crop,
  type PassportDetails,
} from "./passport-data";
import { drawPortrait, type PortraitSource } from "./portrait";

export function PortraitCanvas({
  source,
  crop,
  helmet,
  className,
  onPointerDown,
  onPointerMove,
  onLostPointerCapture,
}: {
  source: PortraitSource;
  crop: Crop;
  helmet: boolean;
  className?: string;
  onPointerDown?: PointerEventHandler<HTMLCanvasElement>;
  onPointerMove?: PointerEventHandler<HTMLCanvasElement>;
  onLostPointerCapture?: PointerEventHandler<HTMLCanvasElement>;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (canvas.current) drawPortrait(canvas.current, source, crop, helmet);
  }, [source, crop, helmet]);

  return (
    <canvas
      ref={canvas}
      className={className}
      width={portraitPixels.width}
      height={portraitPixels.height}
      role="img"
      aria-label="Wybrany portret"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onLostPointerCapture={onLostPointerCapture}
    />
  );
}

export function PassportPreview({
  source,
  crop,
  helmet,
  details,
  cover = false,
}: {
  source: PortraitSource;
  crop: Crop;
  helmet: boolean;
  details: PassportDetails;
  cover?: boolean;
}) {
  const { portrait, name, date } = sheetFields;
  const position = (field: typeof portrait) => ({
    left: `${field.x * 100}%`,
    top: `${field.y * 100}%`,
    width: `${field.w * 100}%`,
    height: `${field.h * 100}%`,
  });
  const image = cover ? "okladki.png" : "wnetrze.png";
  const displayedName = normalizeName(details.name);
  return (
    <figure className="passport-sheet">
      <Image
        unoptimized
        src={`${passportAssets}/${image}`}
        width={506}
        height={716}
        alt={
          cover
            ? "Okładki paszportu z emblematem kopuł"
            : "Karta odkrywcy i dziennik z trzema polami na pieczątki"
        }
      />
      {!cover && (
        <>
          <div className="passport-sheet-portrait" style={position(portrait)}>
            <PortraitCanvas source={source} crop={crop} helmet={helmet} />
          </div>
          <div
            className="passport-sheet-text"
            style={{
              ...position(name),
              color: themes[details.theme].ink,
              fontSize: `${Math.min(2.02, 57 / Math.max(1, displayedName.length))}cqw`,
            }}
          >
            {displayedName}
          </div>
          <div
            className="passport-sheet-text"
            style={{ ...position(date), color: themes[details.theme].ink }}
          >
            {formatExpeditionDate(details.date)}
          </div>
        </>
      )}
    </figure>
  );
}
