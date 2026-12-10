import {
  attractions,
  campaignTiming,
  ticketProducts,
  ticketRules,
  type PublishedRate,
  type TicketProduct,
  type Weekday,
} from "@/data/offer";

export const groupMinimum = 15;

const ticketGroups = [
  { id: "regular", tier: "regular", label: "Dorosły" },
  { id: "child-0-3", tier: "free", label: "Dziecko – 0–3 lat" },
  { id: "school", tier: "reduced", label: "Dziecko 4–18 lat" },
  { id: "student", tier: "reduced", label: "Student" },
  { id: "pension", tier: "reduced", label: "Senior" },
  { id: "disability", tier: "reduced", label: "Osoby z niepełnosprawnością" },
  { id: "family", tier: "special", label: "Rodzina 2 + 2" },
  { id: "group", tier: "special", label: `Grupowy (min. ${groupMinimum} os.)` },
] as const;

type TicketGroup = (typeof ticketGroups)[number];
export type TicketGroupId = TicketGroup["id"];
export type TicketCounts = Partial<Record<TicketGroupId, number>>;
export type TicketSelection = {
  product: keyof typeof ticketProducts | "";
  counts: TicketCounts;
  removedParticipants: number;
};

export const initialTicketSelection: TicketSelection = {
  product: "",
  counts: { regular: 1 },
  removedParticipants: 0,
};

function getRates(
  productId: TicketSelection["product"],
): readonly PublishedRate[] {
  const product: TicketProduct | undefined = productId
    ? ticketProducts[productId]
    : undefined;
  return product?.pricing.status === "reference-only"
    ? product.pricing.rates
    : [];
}

function usesFreeEntryRule(productId: TicketSelection["product"]) {
  const product: TicketProduct | undefined = productId
    ? ticketProducts[productId]
    : undefined;
  return (
    product &&
    product.includes.every((id) => {
      const age = attractions[id].age;
      return age.status !== "confirmed" || age.minimumAge < 3;
    })
  );
}

function matchesGroup(rate: PublishedRate, group: TicketGroup) {
  return rate.group
    ? rate.group === group.id
    : rate.tier === group.tier && group.tier !== "free";
}

export function getTicketGroups(
  productId: TicketSelection["product"],
  date = "",
) {
  const rates = getRates(productId);
  const weekday = getVisitWeekday(date);
  if (!productId) return ticketGroups.filter(({ id }) => id === "regular");
  return ticketGroups.filter((group) => {
    if (group.id === "child-0-3" && usesFreeEntryRule(productId)) return true;
    return rates.some(
      (rate) =>
        matchesGroup(rate, group) &&
        (!rate.verifiedDate ||
          (weekday !== null && rate.verifiedDate === date)) &&
        (weekday === null || !rate.weekdays || rate.weekdays.includes(weekday)),
    );
  });
}

const participantsPerUnit = (id: TicketGroupId) => (id === "family" ? 4 : 1);

export function selectTicketProduct(
  state: TicketSelection,
  product: TicketSelection["product"],
  date = "",
): TicketSelection {
  const counts = { ...state.counts };
  const allowed = new Set(getTicketGroups(product, date).map(({ id }) => id));
  let removedParticipants = 0;
  for (const { id } of ticketGroups) {
    if (allowed.has(id)) continue;
    removedParticipants += (counts[id] ?? 0) * participantsPerUnit(id);
    delete counts[id];
  }
  return { product, counts, removedParticipants };
}

export function changeTicketQuantity(
  state: TicketSelection,
  id: TicketGroupId,
  change: 1 | -1,
  date = "",
) {
  if (!getTicketGroups(state.product, date).some((group) => group.id === id))
    return state;
  const count = state.counts[id] ?? 0;
  const next =
    id === "group" && count <= groupMinimum
      ? change === -1
        ? 0
        : Math.max(groupMinimum, count + 1)
      : Math.max(0, count + change);
  return {
    ...state,
    counts: { ...state.counts, [id]: next },
    removedParticipants: 0,
  };
}

export function getVisitWeekday(date: string): Weekday | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return null;
  const day = new Date(`${date}T00:00:00Z`);
  if (
    Number.isNaN(day.getTime()) ||
    day.toISOString().slice(0, 10) !== date ||
    date < campaignTiming.startDate ||
    date > campaignTiming.endDate
  )
    return null;

  // A date picker returns a Warsaw civil date, not the viewer's local instant.
  return (day.getUTCDay() || 7) as Weekday;
}

export type TicketLine = {
  id: TicketGroupId;
  label: string;
  count: number;
  unitPriceGrosz: number | null;
  subtotalGrosz: number | null;
};

type QuoteProblem =
  | "choose-product"
  | "choose-date"
  | "invalid-date"
  | "no-participants"
  | "ineligible-participants"
  | "needs-child-guardian"
  | "group-minimum"
  | "missing-rate";

export type TicketQuote = {
  participantCount: number;
  lines: readonly TicketLine[];
} & ({ status: "estimate"; totalGrosz: number } | { status: QuoteProblem });

export function calculateTickets(
  productId: TicketSelection["product"],
  date: string,
  counts: TicketCounts,
): TicketQuote {
  const weekday = getVisitWeekday(date);
  const groups = getTicketGroups(productId, date);
  const selected = groups.filter(({ id }) => (counts[id] ?? 0) > 0);
  const participantCount = selected.reduce(
    (total, { id }) => total + (counts[id] ?? 0) * participantsPerUnit(id),
    0,
  );
  const base = { participantCount, lines: [] };
  const allowed = new Set(groups.map(({ id }) => id));
  if (
    ticketGroups.some(({ id }) => {
      const count = counts[id] ?? 0;
      return (
        !Number.isSafeInteger(count) ||
        count < 0 ||
        (count > 0 && !allowed.has(id))
      );
    })
  )
    return { ...base, status: "ineligible-participants" };
  if (!productId) return { ...base, status: "choose-product" };
  if (!date) return { ...base, status: "choose-date" };
  if (weekday === null) return { ...base, status: "invalid-date" };
  if (participantCount === 0) return { ...base, status: "no-participants" };
  if (
    (counts["child-0-3"] ?? 0) > 0 &&
    !(
      counts.regular ||
      counts.pension ||
      counts.family ||
      counts.student ||
      counts.disability ||
      counts.group
    )
  )
    return { ...base, status: "needs-child-guardian" };
  if (counts.group && counts.group < groupMinimum)
    return { ...base, status: "group-minimum" };

  const rates = getRates(productId).filter(
    (rate) =>
      (!rate.verifiedDate || rate.verifiedDate === date) &&
      (!rate.weekdays || rate.weekdays.includes(weekday)),
  );
  const lines = selected.map((group) => {
    const count = counts[group.id] ?? 0;
    const matches = rates.filter((rate) => matchesGroup(rate, group));
    const rate =
      matches.find((rate) => rate.group && rate.verifiedDate) ??
      matches.find((rate) => rate.group && rate.weekdays) ??
      matches.find((rate) => rate.group) ??
      matches.find((rate) => rate.weekdays) ??
      matches[0];
    const unitPriceGrosz =
      rate?.amountGrosz ??
      (group.id === "child-0-3" &&
      usesFreeEntryRule(productId) &&
      ticketRules.eligibility.some(({ id }) => id === "under-three")
        ? 0
        : null);
    return {
      id: group.id,
      label: group.label,
      count,
      unitPriceGrosz,
      subtotalGrosz: unitPriceGrosz === null ? null : count * unitPriceGrosz,
    };
  });

  if (lines.some((line) => line.subtotalGrosz === null))
    return { status: "missing-rate", participantCount, lines };
  return {
    status: "estimate",
    participantCount,
    lines,
    totalGrosz: lines.reduce(
      (total, line) => total + (line.subtotalGrosz ?? 0),
      0,
    ),
  };
}
