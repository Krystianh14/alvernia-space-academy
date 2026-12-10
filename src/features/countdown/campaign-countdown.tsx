"use client";

import { Clock3 } from "lucide-react";
import { useSyncExternalStore } from "react";
import { campaignTiming } from "@/data/offer";
import {
  createCampaignCountdown,
  formatDays,
  subscribeToClock,
} from "./countdown";

const getDays = createCampaignCountdown(
  campaignTiming.startDate,
  campaignTiming.timeZone,
);
const getSnapshot = () => getDays(new Date());
const getServerSnapshot = () => null;

export function CampaignCountdown({ label }: { label: string }) {
  const days = useSyncExternalStore(
    subscribeToClock,
    getSnapshot,
    getServerSnapshot,
  );

  if (!days) return null;

  const [number, unit] = formatDays(days).split(" ");

  return (
    <p className="hero-countdown">
      <Clock3 size={18} aria-hidden="true" />
      <span className="hero-countdown-label">{label}</span>
      <strong>
        <span>{number}</span> {unit}
      </strong>
    </p>
  );
}
