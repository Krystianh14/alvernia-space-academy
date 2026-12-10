import { Camera, VideoOff } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { capturePortrait, type PortraitSource } from "./portrait";

function stopTracks(stream: MediaStream) {
  stream.getTracks().forEach((track) => track.stop());
}

export function PassportCamera({
  onCapture,
}: {
  onCapture: (source: PortraitSource) => void;
}) {
  const request = useRef(0);
  const stream = useRef<MediaStream | null>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [status, setStatus] = useState<"idle" | "pending" | "live">("idle");
  const [ready, setReady] = useState(false);
  const [error, setError] = useState("");

  const stop = useCallback(() => {
    request.current++;
    if (stream.current) stopTracks(stream.current);
    stream.current = null;
    if (video.current) video.current.srcObject = null;
  }, []);

  useEffect(() => {
    function hide() {
      if (!document.hidden) return;
      stop();
      setStatus("idle");
      setReady(false);
    }
    document.addEventListener("visibilitychange", hide);
    window.addEventListener("pagehide", stop);
    return () => {
      document.removeEventListener("visibilitychange", hide);
      window.removeEventListener("pagehide", stop);
      stop();
    };
  }, [stop]);

  async function start() {
    const id = ++request.current;
    setError("");
    setReady(false);
    setStatus("pending");
    try {
      if (!navigator.mediaDevices?.getUserMedia) throw new Error("unavailable");
      const next = await navigator.mediaDevices.getUserMedia({
        audio: false,
        video: { facingMode: "user" },
      });
      if (request.current !== id || !video.current) {
        stopTracks(next);
        return;
      }
      stream.current = next;
      video.current.srcObject = next;
      setStatus("live");
      await video.current.play();
    } catch (reason) {
      if (request.current !== id) return;
      stop();
      setStatus("idle");
      setError(
        reason instanceof DOMException && reason.name === "NotAllowedError"
          ? "Brak zgody na kamerę. Wybierz zdjęcie z urządzenia lub awatar."
          : "Kamera jest niedostępna. Wybierz zdjęcie z urządzenia lub awatar.",
      );
    }
  }

  return (
    <div className="passport-camera">
      <div className="passport-camera-frame" hidden={status !== "live"}>
        <video
          ref={video}
          muted
          playsInline
          aria-label="Podgląd kamery"
          onCanPlay={() => setReady(true)}
        />
        <svg
          className="passport-camera-guide"
          viewBox="0 0 360 434"
          aria-hidden="true"
        >
          <ellipse
            cx="180"
            cy="200"
            rx="114"
            ry="151"
            fill="none"
            stroke="white"
            strokeWidth="2"
            strokeDasharray="9 7"
          />
        </svg>
      </div>
      {status === "live" && (
        <p className="form-note">
          Ustaw twarz w obrysie i zostaw trochę miejsca nad głową.
        </p>
      )}
      {status === "idle" ? (
        <button
          type="button"
          className="action action--outline"
          onClick={() => void start()}
        >
          <Camera size={17} aria-hidden="true" /> Włącz kamerę
        </button>
      ) : (
        <div className="passport-actions">
          {status === "pending" && (
            <span role="status">Oczekiwanie na dostęp do kamery</span>
          )}
          {status === "live" && (
            <button
              type="button"
              className="action action--primary"
              disabled={!ready}
              onClick={() => {
                if (!video.current?.videoWidth) return;
                const photo = capturePortrait(video.current);
                stop();
                setStatus("idle");
                onCapture(photo);
              }}
            >
              <Camera size={17} aria-hidden="true" /> Zrób zdjęcie
            </button>
          )}
          <button
            type="button"
            className="action action--outline"
            onClick={() => {
              stop();
              setStatus("idle");
            }}
          >
            <VideoOff size={17} aria-hidden="true" /> Wyłącz kamerę
          </button>
        </div>
      )}
      {error && (
        <p className="passport-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
