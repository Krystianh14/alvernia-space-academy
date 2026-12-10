"use client";

import {
  ArrowLeft,
  ArrowRight,
  Download,
  FileText,
  RotateCcw,
  ScanLine,
} from "lucide-react";
import { motion } from "motion/react";
import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type FormEvent,
} from "react";
import { interfaceEase } from "@/features/cinematic-motion/animated-value";
import { useReducedMotion } from "@/features/cinematic-motion/use-reduced-motion";
import {
  formatExpeditionDate,
  initialCrop,
  normalizeName,
  portraitPixels,
  themes,
  validName,
  type PassportDetails,
  type ThemeId,
} from "./passport-data";
import { PassportPreview } from "./passport-preview";
import { drawPortrait, type PortraitSource } from "./portrait";
import { PortraitStep } from "./portrait-step";

const steps = [
  "Wybór portretu",
  "Personalizacja",
  "Podgląd paszportu",
  "PDF i druk",
];
const blankDetails: PassportDetails = { name: "", date: "", theme: "orbit" };

function subscribeToLocation(update: () => void) {
  window.addEventListener("popstate", update);
  return () => window.removeEventListener("popstate", update);
}

function isKiosk() {
  return new URLSearchParams(location.search).get("passport") === "kiosk";
}

export function PassportCreator() {
  const [manuallyOpen, setOpen] = useState(false);
  const kiosk = useSyncExternalStore(subscribeToLocation, isKiosk, () => false);
  const open = manuallyOpen || kiosk;
  const [step, setStep] = useState(0);
  const [source, setSource] = useState<PortraitSource | null>(null);
  const [avatar, setAvatar] = useState("");
  const [crop, setCrop] = useState(initialCrop);
  const [helmet, setHelmet] = useState(false);
  const [details, setDetails] = useState(blankDetails);
  const [cover, setCover] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [pdfUrl, setPdfUrl] = useState("");
  const resources = useRef({ url: "", generation: 0 });
  const heading = useRef<HTMLHeadingElement>(null);
  const launcher = useRef<HTMLButtonElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const active = resources.current;
    return () => {
      active.generation++;
      if (active.url) URL.revokeObjectURL(active.url);
    };
  }, []);

  useEffect(() => {
    if (open) heading.current?.focus();
  }, [open, step]);

  function releasePdf() {
    resources.current.generation++;
    if (resources.current.url) URL.revokeObjectURL(resources.current.url);
    resources.current.url = "";
    setPdfUrl("");
    setBusy(false);
  }

  function goTo(next: number) {
    releasePdf();
    setError("");
    setCover(false);
    setStep(next);
  }

  function reset() {
    goTo(0);
    setSource(null);
    setAvatar("");
    setCrop(initialCrop);
    setHelmet(false);
    setDetails(blankDetails);
    heading.current?.focus();
  }

  function navigate(next: number) {
    if (next === step) return;
    if (next > 0 && !source) {
      goTo(0);
      setError("Dodaj zdjęcie lub wybierz awatar, aby przejść dalej.");
      return;
    }
    if (next > 1) {
      const name = normalizeName(details.name);
      const message = !name
        ? "Wpisz imię lub pseudonim."
        : !validName(name)
          ? "Sprawdź imię lub pseudonim. Użyj do 36 znaków zgodnie z podpowiedzią przy polu."
          : !formatExpeditionDate(details.date)
            ? "Wybierz prawidłową datę ekspedycji."
            : "";
      if (message) {
        goTo(1);
        setError(message);
        return;
      }
    }
    goTo(next);
  }

  function moveForward(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (step < 3) navigate(step + 1);
  }

  async function preparePdf() {
    if (!source || busy) return;
    const id = ++resources.current.generation;
    setError("");
    setBusy(true);
    try {
      const canvas = document.createElement("canvas");
      canvas.width = portraitPixels.width;
      canvas.height = portraitPixels.height;
      drawPortrait(canvas, source, crop, helmet);
      const { createPassportPdf } = await import("./passport-pdf");
      const pdf = await createPassportPdf(canvas, details);
      if (resources.current.generation !== id) return;
      resources.current.url = URL.createObjectURL(pdf);
      setPdfUrl(resources.current.url);
    } catch {
      if (resources.current.generation === id) {
        setError("Nie udało się przygotować PDF. Spróbuj ponownie.");
      }
    } finally {
      if (resources.current.generation === id) setBusy(false);
    }
  }

  return (
    <div className="container passport-creator">
      {!open ? (
        <button
          type="button"
          ref={launcher}
          className="action action--primary passport-launch"
          onClick={() => setOpen(true)}
        >
          <ScanLine size={18} aria-hidden="true" /> Stwórz paszport{" "}
          <ArrowRight size={17} aria-hidden="true" />
        </button>
      ) : (
        <div className="passport-builder">
          <div className="passport-builder-top">
            <p className="eyebrow">
              {kiosk ? "Tryb stanowiska" : "Kreator paszportu"}
            </p>
            {!kiosk && (
              <button
                className="action action--inline"
                type="button"
                onClick={() => {
                  reset();
                  setOpen(false);
                  requestAnimationFrame(() => launcher.current?.focus());
                }}
              >
                Zamknij kreator
              </button>
            )}
          </div>
          <ol
            className="passport-progress"
            aria-label="Etapy tworzenia paszportu"
          >
            {steps.map((label, index) => (
              <li key={label} data-complete={index < step || undefined}>
                <button
                  type="button"
                  aria-current={index === step ? "step" : undefined}
                  onClick={() => navigate(index)}
                >
                  <span aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {label}
                </button>
              </li>
            ))}
          </ol>
          <form onSubmit={moveForward} autoComplete="off" noValidate>
            <h3 ref={heading} tabIndex={-1}>
              {steps[step]}
            </h3>
            {error && (
              <p className="passport-error" role="alert">
                {error}
              </p>
            )}
            <motion.div
              key={step}
              initial={!reduced ? { opacity: 0.88, y: 7 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduced ? 0 : 0.23, ease: interfaceEase }}
            >
              {step === 0 && (
                <PortraitStep
                  source={source}
                  crop={crop}
                  helmet={helmet}
                  avatar={avatar}
                  onSource={(portrait, avatarId = "") => {
                    setSource(portrait);
                    setAvatar(avatarId);
                    setCrop(initialCrop);
                    setHelmet(false);
                  }}
                  onCrop={setCrop}
                  onHelmet={setHelmet}
                />
              )}
              {step === 1 && source && (
                <div className="passport-step-grid">
                  <div className="passport-details">
                    <label className="field">
                      Imię lub pseudonim
                      <input
                        type="text"
                        spellCheck={false}
                        autoCorrect="off"
                        autoComplete="off"
                        required
                        maxLength={36}
                        value={details.name}
                        onChange={(event) =>
                          setDetails({ ...details, name: event.target.value })
                        }
                        aria-describedby="passport-name-hint"
                      />
                    </label>
                    <p className="form-note" id="passport-name-hint">
                      Do 36 znaków. Wpisz litery łacińskie, cyfry, spacje,
                      kropki, myślniki lub apostrofy.
                    </p>
                    <label className="field">
                      Data ekspedycji
                      <input
                        type="date"
                        min="1900-01-01"
                        max="9999-12-31"
                        required
                        value={details.date}
                        onChange={(event) =>
                          setDetails({ ...details, date: event.target.value })
                        }
                      />
                    </label>
                    <fieldset className="passport-theme">
                      <legend>Motyw personalizacji</legend>
                      {(Object.keys(themes) as ThemeId[]).map((theme) => (
                        <label key={theme} className="passport-check">
                          <input
                            type="radio"
                            name="passport-theme"
                            checked={details.theme === theme}
                            onChange={() => setDetails({ ...details, theme })}
                          />
                          <span
                            className="passport-swatch"
                            style={{ backgroundColor: themes[theme].accent }}
                            aria-hidden="true"
                          />
                          {themes[theme].label}
                        </label>
                      ))}
                    </fieldset>
                  </div>
                  <PassportPreview
                    source={source}
                    crop={crop}
                    helmet={helmet}
                    details={details}
                  />
                </div>
              )}
              {step === 2 && source && (
                <div className="passport-step-grid">
                  <div>
                    <p>
                      Sprawdź dane i kadr. Podpis złożysz ręcznie na wydruku.
                    </p>
                    <div className="passport-actions passport-preview-options">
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
                  </div>
                  <PassportPreview
                    source={source}
                    crop={crop}
                    helmet={helmet}
                    details={details}
                    cover={cover}
                  />
                </div>
              )}
              {step === 3 && (
                <>
                  <ol className="passport-print-guide">
                    <li>
                      Wydrukuj dwustronnie na jednej kartce A4, po długiej
                      krawędzi, w skali 100%.
                    </li>
                    <li>
                      Odetnij górny i dolny pas według znaczników. Rozkładówka
                      ma 210 × 148 mm.
                    </li>
                    <li>
                      Złóż kartkę wzdłuż środkowego znacznika do 105 × 148 mm i
                      podpisz paszport.
                    </li>
                  </ol>
                  <div className="passport-actions">
                    {pdfUrl ? (
                      <>
                        <a
                          className="action action--primary"
                          href={pdfUrl}
                          download="paszport-odkrywcy.pdf"
                        >
                          <Download size={17} aria-hidden="true" /> Pobierz PDF
                        </a>
                        <a
                          className="action action--outline"
                          href={pdfUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <FileText size={17} aria-hidden="true" /> Otwórz PDF
                          do druku
                        </a>
                      </>
                    ) : (
                      <button
                        type="button"
                        className="action action--primary"
                        disabled={busy}
                        onClick={() => void preparePdf()}
                      >
                        <FileText size={17} aria-hidden="true" />{" "}
                        {busy ? "Przygotowywanie PDF…" : "Przygotuj PDF"}
                      </button>
                    )}
                  </div>
                  <p className="form-note" role="status">
                    {pdfUrl
                      ? "PDF gotowy. W podglądzie PDF wybierz Drukuj i sprawdź ustawienia drukarki."
                      : ""}
                  </p>
                </>
              )}
            </motion.div>
            <div className="passport-controls passport-actions">
              {step > 0 && (
                <button
                  className="action action--outline"
                  type="button"
                  onClick={() => goTo(step - 1)}
                >
                  <ArrowLeft size={17} aria-hidden="true" /> Wstecz
                </button>
              )}
              {step < 3 && (
                <button
                  className="action action--primary"
                  type="submit"
                  disabled={!source}
                >
                  Dalej <ArrowRight size={17} aria-hidden="true" />
                </button>
              )}
              {(step === 3 || (kiosk && source)) && (
                <button
                  className="action action--outline"
                  type="button"
                  onClick={reset}
                >
                  <RotateCcw size={17} aria-hidden="true" /> Stwórz kolejny
                  paszport
                </button>
              )}
            </div>
          </form>
          {kiosk && (
            <p className="form-note">
              Reset czyści dane w kreatorze. Pobrane pliki i kolejkę drukowania
              usuń na stanowisku obsługi.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
