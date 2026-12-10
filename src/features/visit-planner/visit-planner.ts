import {
  attractions,
  campaignTiming,
  ticketProducts,
  type AttractionId,
  type TicketProduct,
  type TicketProductId,
} from "@/data/offer";

export const visitTimeOptions = [
  { value: 60, label: "Do 1 godziny" },
  { value: 120, label: "Do 2 godzin" },
  { value: 180, label: "Do 3 godzin" },
] as const;

export const childAgeOptions = [
  { value: "under-3", minimum: 0, label: "Poniżej 3 lat" },
  { value: "3-7", minimum: 3, label: "3–7 lat" },
  { value: "8-12", minimum: 8, label: "8–12 lat" },
  { value: "13+", minimum: 13, label: "13 lat i więcej" },
  { value: "adults", minimum: null, label: "Sami dorośli" },
] as const;

export const visitInterests = {
  space: "Kosmos",
  robots: "Roboty",
  film: "Film",
} as const;

export type VisitInterest = keyof typeof visitInterests;

const interestByAttraction: Record<AttractionId, VisitInterest> = {
  cinema: "space",
  mars: "robots",
  filmworld: "film",
};

type VisitPreferences = {
  availableMinutes: number;
  youngestAge: number | null;
  interests: readonly VisitInterest[];
};

export type VisitPlan = {
  productId: TicketProductId;
  productName: string;
  durationMinutes: number;
  durationIsAttractionsOnly: boolean;
  steps: readonly {
    id: AttractionId;
    label: string;
    durationMinutes: number;
  }[];
  matchingInterests: readonly VisitInterest[];
  needsAgeConfirmation: readonly AttractionId[];
  needsCompanion: readonly AttractionId[];
  hasTemporaryExhibition: boolean;
};

export function recommendVisit({
  availableMinutes,
  youngestAge,
  interests,
}: VisitPreferences): VisitPlan | null {
  if (!Number.isFinite(availableMinutes) || availableMinutes <= 0) return null;

  const preferred = new Set(interests);
  const candidates: VisitPlan[] = [];

  for (const productId of Object.keys(ticketProducts) as TicketProductId[]) {
    const product: TicketProduct = ticketProducts[productId];
    const included = product.includes.map((id) => attractions[id]);

    if (
      included.some(
        ({ age, firstAnnouncedSessionOn }) =>
          (age.status === "confirmed" &&
            youngestAge !== null &&
            youngestAge < age.minimumAge) ||
          (firstAnnouncedSessionOn !== undefined &&
            firstAnnouncedSessionOn > campaignTiming.endDate),
      )
    )
      continue;

    const matchingInterests = product.includes
      .map((id) => interestByAttraction[id])
      .filter((interest) => preferred.has(interest));
    if (matchingInterests.length === 0) continue;

    const durationMinutes =
      product.durationMinutes ??
      included.reduce(
        (total, attraction) => total + attraction.durationMinutes,
        0,
      );
    if (durationMinutes > availableMinutes) continue;

    candidates.push({
      productId,
      productName: product.name,
      durationMinutes,
      durationIsAttractionsOnly: product.durationMinutes === null,
      steps: (product.publishedSequence ?? product.includes).map((id) => ({
        id,
        label: attractions[id].name,
        durationMinutes: attractions[id].durationMinutes,
      })),
      matchingInterests,
      needsAgeConfirmation: product.includes.filter(
        (id) =>
          youngestAge !== null && attractions[id].age.status !== "confirmed",
      ),
      needsCompanion: product.includes.filter((id) => {
        const threshold = attractions[id].companionRequiredUnder;
        return (
          youngestAge !== null &&
          threshold !== undefined &&
          youngestAge < threshold
        );
      }),
      hasTemporaryExhibition: included.some(
        (attraction) => attraction.temporaryExhibition,
      ),
    });
  }

  return (
    candidates.sort(
      (a, b) =>
        b.matchingInterests.length - a.matchingInterests.length ||
        a.steps.length - b.steps.length ||
        a.needsAgeConfirmation.length - b.needsAgeConfirmation.length ||
        a.durationMinutes - b.durationMinutes,
    )[0] ?? null
  );
}
