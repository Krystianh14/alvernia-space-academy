import {
  attractions,
  campaignTiming,
  ticketProducts,
  ticketRules,
  type PublishedRate,
  type TicketProduct,
  type TicketProductId,
  type TicketTier,
  type Weekday,
} from "@/data/offer";

const regularGroup = {
  id: "regular",
  tier: "regular",
  label: "Bilet normalny",
} as const;
const packageGroups = [
  { id: "child-0-3", tier: "free", label: "Dziecko 0–3 lata" },
  { id: "family", tier: "reduced", label: "Rodzina 2 + 2" },
  { id: "group", tier: "reduced", label: "Grupowy (min. 15 osób)" },
] as const;
const ticketGroups = [regularGroup, ...ticketRules.eligibility, ...packageGroups] as const;

export type TicketGroupId = (typeof ticketGroups)[number]["id"];
export type TicketCounts = Partial<Record<TicketGroupId, number>>;
export type TicketSelection = {
  product: TicketProductId | "";
  counts: TicketCounts;
  removedParticipants: number;
};

export const initialTicketSelection: TicketSelection = {
  product: "",
  counts: { regular: 1 },
  removedParticipants: 0,
};

export function getTicketGroups(productId: TicketSelection["product"]) {
  const product: TicketProduct | undefined = productId
    ? ticketProducts[productId]
    : undefined;
  const minimumAge = Math.max(
    0,
    ...(product?.includes ?? []).map((id) => {
      const age = attractions[id].age;
      return age.status === "confirmed" ? age.minimumAge : 0;
    }),
  );

  const rates =
    product?.pricing.status === "reference-only" ? product.pricing.rates : [];
  const hasPackageRates = rates.some((rate) => rate.group);
  return ticketGroups.filter((group) => {
    if (packageGroups.some(({ id }) => id === group.id))
      return rates.some((rate) => rate.group === group.id);
    if (hasPackageRates && ["companion", "companion-under-sixteen"].includes(group.id))
      return false;
    return !("underAge" in group) || group.underAge > minimumAge;
  });
}

export function selectTicketProduct(
  state: TicketSelection,
  product: TicketSelection["product"],
): TicketSelection {
  if (state.product === product) return state;

  const counts = { ...state.counts };
  const allowed = new Set(getTicketGroups(product).map(({ id }) => id));
  let removedParticipants = 0;
  for (const { id } of ticketGroups) {
    if (allowed.has(id)) continue;
    removedParticipants += counts[id] ?? 0;
    delete counts[id];
  }
  return { product, counts, removedParticipants };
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
  tier: TicketTier;
  group?: TicketGroupId;
  label?: string;
  count: number;
  unitPriceGrosz: number;
  subtotalGrosz: number;
};

type QuoteBase = {
  participantCount: number;
  referenceRates: readonly PublishedRate[];
};

type QuoteProblem =
  | "choose-product"
  | "choose-date"
  | "invalid-date"
  | "no-participants"
  | "ineligible-participants"
  | "unpaired-companions"
  | "needs-child-guardian"
  | "group-minimum"
  | "missing-rate";

export type TicketQuote = QuoteBase &
  (
    | { status: "estimate"; lines: readonly TicketLine[]; totalGrosz: number }
    | { status: QuoteProblem }
  );

export function calculateTickets(
  productId: TicketSelection["product"],
  date: string,
  counts: TicketCounts,
): TicketQuote {
  const weekday = getVisitWeekday(date);
  const product: TicketProduct | undefined = productId
    ? ticketProducts[productId]
    : undefined;
  const rates =
    product?.pricing.status === "reference-only" ? product.pricing.rates : [];
  const applicableRates = rates.filter(
    (rate) =>
      (!rate.verifiedDate || rate.verifiedDate === date) &&
      (weekday === null || !rate.weekdays || rate.weekdays.includes(weekday)),
  );
  const groups = getTicketGroups(productId);
  const tierCounts: Record<TicketTier, number> = {
    regular: 0,
    reduced: 0,
    free: 0,
  };
  for (const { id, tier } of groups)
    tierCounts[tier] += (counts[id] ?? 0) * (id === "family" ? 4 : 1);

  const participantCount = Object.values(tierCounts).reduce(
    (sum, count) => sum + count,
    0,
  );
  const base = {
    participantCount,
    referenceRates: applicableRates.length ? applicableRates : rates,
  };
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
  if (!product) return { ...base, status: "choose-product" };
  const companions =
    (counts.companion ?? 0) + (counts["companion-under-sixteen"] ?? 0);
  if (companions > participantCount - companions)
    return { ...base, status: "unpaired-companions" };
  if (participantCount > 0 && participantCount === (counts["under-three"] ?? 0) + (counts["child-0-3"] ?? 0))
    return { ...base, status: "needs-child-guardian" };
  if (!date) return { ...base, status: "choose-date" };
  if (weekday === null) return { ...base, status: "invalid-date" };
  if (participantCount === 0) return { ...base, status: "no-participants" };

  const lines: TicketLine[] = [];
  if ((counts.group ?? 0) > 0 && (counts.group ?? 0) < 15)
    return { ...base, status: "group-minimum" };

  for (const { id, tier, label } of groups) {
    const count = counts[id] ?? 0;
    if (count === 0) continue;
    const rate = applicableRates.find((candidate) => candidate.group === id);
    if (!rate) {
      if (packageGroups.some((group) => group.id === id))
        return { ...base, status: "missing-rate" };
      continue;
    }

    tierCounts[tier] -= count * (id === "family" ? 4 : 1);
    lines.push({
      tier,
      group: id,
      label,
      count,
      unitPriceGrosz: rate.amountGrosz,
      subtotalGrosz: count * rate.amountGrosz,
    });
  }
  for (const tier of ["regular", "reduced", "free"] as const) {
    const count = tierCounts[tier];
    if (count === 0) continue;

    const eligible = applicableRates.filter((rate) => rate.tier === tier && !rate.group);
    const specific = eligible.filter((rate) => rate.weekdays);
    const matching = specific.length > 0 ? specific : eligible;
    const unitPriceGrosz =
      tier === "free"
        ? 0
        : matching.length === 1
          ? matching[0].amountGrosz
          : undefined;

    if (unitPriceGrosz === undefined)
      return { ...base, status: "missing-rate" };
    lines.push({
      tier,
      count,
      unitPriceGrosz,
      subtotalGrosz: count * unitPriceGrosz,
    });
  }

  return {
    ...base,
    status: "estimate",
    lines,
    totalGrosz: lines.reduce((total, line) => total + line.subtotalGrosz, 0),
  };
}
