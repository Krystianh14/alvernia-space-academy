const dayMilliseconds = 86_400_000;

export function createCampaignCountdown(startDate: string, timeZone: string) {
  const localDate = new Intl.DateTimeFormat("en", {
    timeZone,
    calendar: "iso8601",
    numberingSystem: "latn",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
  const start = Date.parse(startDate);

  return (now: Date) => {
    const parts = localDate.formatToParts(now);
    const year = parts.find(({ type }) => type === "year")?.value;
    const month = parts.find(({ type }) => type === "month")?.value;
    const day = parts.find(({ type }) => type === "day")?.value;
    const localDay = Date.parse([year, month, day].join("-"));
    return Math.max(0, (start - localDay) / dayMilliseconds);
  };
}

export function formatDays(days: number) {
  return `${days} ${days === 1 ? "dzień" : "dni"}`;
}

export function subscribeToClock(onChange: () => void) {
  const minuteMilliseconds = 60_000;
  let timeout: ReturnType<typeof setTimeout>;

  const schedule = () => {
    timeout = setTimeout(
      () => {
        onChange();
        schedule();
      },
      minuteMilliseconds - (Date.now() % minuteMilliseconds),
    );
  };
  const refresh = () => {
    clearTimeout(timeout);
    onChange();
    schedule();
  };

  schedule();
  document.addEventListener("visibilitychange", refresh);
  window.addEventListener("pageshow", refresh);
  return () => {
    clearTimeout(timeout);
    document.removeEventListener("visibilitychange", refresh);
    window.removeEventListener("pageshow", refresh);
  };
}
