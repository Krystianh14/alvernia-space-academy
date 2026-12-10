"use client";

import { ArrowRight, ScanLine } from "lucide-react";
import dynamic from "next/dynamic";
import { useRef, useState, useSyncExternalStore } from "react";

const PassportCreator = dynamic(
  () => import("./passport-creator").then((module) => module.PassportCreator),
  {
    loading: () => <p role="status">Otwieranie kreatora…</p>,
  },
);

function subscribeToLocation(update: () => void) {
  window.addEventListener("popstate", update);
  return () => window.removeEventListener("popstate", update);
}

function isKiosk() {
  return new URLSearchParams(location.search).get("passport") === "kiosk";
}

export function PassportLauncher() {
  const [open, setOpen] = useState(false);
  const kiosk = useSyncExternalStore(subscribeToLocation, isKiosk, () => false);
  const trigger = useRef<HTMLButtonElement>(null);

  return (
    <div className="container passport-creator">
      {open || kiosk ? (
        <PassportCreator
          kiosk={kiosk}
          onClose={() => {
            setOpen(false);
            requestAnimationFrame(() => trigger.current?.focus());
          }}
        />
      ) : (
        <button
          type="button"
          ref={trigger}
          className="action action--primary passport-launch"
          onClick={() => setOpen(true)}
        >
          <ScanLine size={18} aria-hidden="true" /> Stwórz paszport{" "}
          <ArrowRight size={17} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
