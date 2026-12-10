import Image from "next/image";
import { Maximize2, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { interfaceEase } from "@/features/cinematic-motion/animated-value";
import { useReducedMotion } from "@/features/cinematic-motion/use-reduced-motion";
import {
  useEffect,
  useId,
  useRef,
  useState,
  type PointerEventHandler,
} from "react";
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

type PassportPreviewProps = {
  source: PortraitSource;
  crop: Crop;
  helmet: boolean;
  details: PassportDetails;
  cover?: boolean;
};

export function PassportPreview(props: PassportPreviewProps) {
  const titleId = useId();
  const dialogId = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const outsidePress = useRef(false);
  const [visible, setVisible] = useState(false);
  const [cover, setCover] = useState(false);
  const [zoom, setZoom] = useState(100);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (visible) closeButton.current?.focus({ preventScroll: true });
  }, [visible]);

  function open() {
    if (!dialog.current || dialog.current.open) return;
    setCover(Boolean(props.cover));
    setZoom(100);
    setVisible(true);
    dialog.current.showModal();
  }

  return (
    <div className="passport-preview">
      <button
        ref={trigger}
        type="button"
        className="passport-preview-trigger"
        aria-haspopup="dialog"
        aria-controls={dialogId}
        aria-label="Powiększ podgląd paszportu"
        onClick={open}
      >
        <PassportSheet {...props} />
        <span className="passport-preview-icon" aria-hidden="true">
          <Maximize2 size={18} />
        </span>
      </button>
      <dialog
        ref={dialog}
        id={dialogId}
        className="passport-preview-dialog"
        aria-labelledby={titleId}
        onKeyDown={(event) => {
          if (event.key !== "Tab") return;
          const items = event.currentTarget.querySelectorAll<HTMLElement>(
            'button:not([disabled]), input:not([disabled]), [tabindex="0"]',
          );
          const first = items[0];
          const last = items[items.length - 1];
          if (event.shiftKey && document.activeElement === first && last) {
            event.preventDefault();
            last.focus();
          } else if (
            !event.shiftKey &&
            document.activeElement === last &&
            first
          ) {
            event.preventDefault();
            first.focus();
          }
        }}
        onCancel={(event) => {
          event.preventDefault();
          setVisible(false);
        }}
        onPointerDown={(event) => {
          outsidePress.current = event.target === event.currentTarget;
        }}
        onClick={(event) => {
          if (outsidePress.current && event.target === event.currentTarget)
            setVisible(false);
        }}
        onClose={() => {
          setVisible(false);
          trigger.current?.focus({ preventScroll: true });
        }}
      >
        <AnimatePresence onExitComplete={() => dialog.current?.close()}>
          {visible && (
            <motion.div
              className="passport-preview-panel"
              initial={reduced ? false : { opacity: 0, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduced ? { opacity: 1 } : { opacity: 0, scale: 0.985 }}
              transition={{ duration: reduced ? 0 : 0.18, ease: interfaceEase }}
            >
              <div className="passport-preview-header">
                <h3 id={titleId}>Powiększony podgląd paszportu</h3>
                <button
                  type="button"
                  className="passport-preview-close"
                  aria-label="Zamknij podgląd"
                  ref={closeButton}
                  onClick={() => setVisible(false)}
                >
                  <X size={21} aria-hidden="true" />
                </button>
              </div>
              <div className="passport-preview-tools">
                <div role="group" aria-label="Strona dokumentu">
                  <button
                    type="button"
                    className="action action--outline"
                    aria-pressed={!cover}
                    onClick={() => setCover(false)}
                  >
                    Wnętrze
                  </button>
                  <button
                    type="button"
                    className="action action--outline"
                    aria-pressed={cover}
                    onClick={() => setCover(true)}
                  >
                    Okładki
                  </button>
                </div>
                <label className="passport-preview-zoom">
                  <span>
                    Powiększenie{" "}
                    <span
                      aria-hidden="true"
                      className="passport-preview-zoom-value"
                    >
                      {zoom}%
                    </span>
                  </span>
                  <input
                    type="range"
                    min="100"
                    max="250"
                    step="25"
                    aria-valuetext={`${zoom}%`}
                    value={zoom}
                    onChange={(event) => setZoom(Number(event.target.value))}
                  />
                </label>
              </div>
              <div
                className="passport-preview-scroll"
                role="region"
                tabIndex={0}
                aria-label="Dokument do przewijania"
              >
                <div className="passport-preview-fit">
                  <div
                    className="passport-preview-paper"
                    style={{ width: `${zoom}%` }}
                  >
                    <PassportSheet {...props} cover={cover} />
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </dialog>
    </div>
  );
}

function PassportSheet({
  source,
  crop,
  helmet,
  details,
  cover = false,
}: PassportPreviewProps) {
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
    <span className="passport-sheet">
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
          <span className="passport-sheet-portrait" style={position(portrait)}>
            <PortraitCanvas source={source} crop={crop} helmet={helmet} />
          </span>
          <span
            className="passport-sheet-text"
            style={{
              ...position(name),
              color: themes[details.theme].ink,
              fontSize: `${Math.min(2.02, 57 / Math.max(1, displayedName.length))}cqw`,
            }}
          >
            {displayedName}
          </span>
          <span
            className="passport-sheet-text"
            style={{ ...position(date), color: themes[details.theme].ink }}
          >
            {formatExpeditionDate(details.date)}
          </span>
        </>
      )}
    </span>
  );
}
