export const offerSources = {
  home: "https://alverniaplanet.com/",
  cinema: "https://alverniaplanet.com/atrakcje/kino-360",
  filmworld: "https://alverniaplanet.com/atrakcje/filmworld",
  mars: "https://alverniaplanet.com/mars-colonization",
  visit: "https://alverniaplanet.com/wizyta",
  faq: "https://alverniaplanet.com/faq",
  terms: "https://alverniaplanet.com/stopka/regulamin.pdf",
  directions: "https://alverniaplanet.com/jak-dojechac",
  bookingRedirect: "https://alverniaplanet.com/rezerwuj",
  booking: "https://bilety.alverniaplanet.com/rezerwacja/wydarzenie.html?d=3",
  flex: "https://bilety.alverniaplanet.com/bony/vouchery-serie.html?d=3",
} as const;

export const offerVerifiedOn = "2026-12-10";
export const officialBookingUrl = offerSources.booking;

type OfferSource = keyof typeof offerSources;
type AttractionId = "cinema" | "mars" | "filmworld";
type Weekday = 1 | 2 | 3 | 4 | 5 | 6 | 7; // ISO: Monday = 1
export type TicketTier = "regular" | "reduced" | "free";
type AgeRule =
  | { status: "confirmed"; minimumAge: number }
  | { status: "unpublished" }
  | { status: "needs-confirmation"; relatedRule: string; note: string };

type Attraction = {
  name: string;
  durationMinutes: number;
  age: AgeRule;
  companionRequiredUnder?: number;
  firstAnnouncedSessionOn?: string;
  temporaryExhibition?: boolean;
  sources: readonly OfferSource[];
};

export const attractions: Readonly<Record<AttractionId, Attraction>> = {
  cinema: {
    name: "Kino 360°",
    durationMinutes: 30,
    age: { status: "confirmed", minimumAge: 3 },
    companionRequiredUnder: 13,
    sources: ["cinema", "terms"],
  },
  mars: {
    name: "Mars Colonization",
    durationMinutes: 60,
    firstAnnouncedSessionOn: "2027-01-02",
    temporaryExhibition: true,
    age: {
      status: "needs-confirmation",
      relatedRule: "§21 ust. 15: od 4. roku życia w Projekcie Mars.",
      note: "§21 dotyczy Projektu Mars, opisanego jako plan filmowy. Strona Mars Colonization nie podaje minimum dla misji z robotami.",
    },
    sources: ["mars", "visit", "terms"],
  },
  filmworld: {
    name: "FILMWORLD",
    durationMinutes: 75,
    age: { status: "unpublished" },
    companionRequiredUnder: 18,
    sources: ["filmworld", "terms"],
  },
};

export const cinemaRepertoire = [
  {
    title: "One Step Beyond: A Journey to Mars",
    durationMinutes: 30,
    audience: "Szeroka publiczność",
  },
  {
    title: "The Stellars",
    durationMinutes: 30,
    audience: "Dzieci 3–8 lat i rodziny",
  },
  {
    title: "TIME",
    durationMinutes: 30,
    audience: "Od 8 lat, rodziny i dorośli",
  },
  {
    title: "Explore",
    durationMinutes: 27,
    audience: "Starsze dzieci, rodziny i dorośli",
  },
] as const;

type TicketRule = {
  id: string;
  tier: Exclude<TicketTier, "regular">;
  label: string;
  proof: string;
  underAge?: number;
  accompaniedGuestUnderAge?: number;
  maxPerAccompaniedGuest?: number;
};

export const ticketRules = {
  source: "terms",
  eligibility: [
    {
      id: "school",
      tier: "reduced",
      label: "Dzieci i młodzież szkolna",
      underAge: 19,
      proof: "Ważna legitymacja szkolna.",
    },
    {
      id: "student",
      tier: "reduced",
      label: "Studenci i doktoranci",
      underAge: 26,
      proof: "Ważna legitymacja studencka lub doktorancka.",
    },
    {
      id: "pension",
      tier: "reduced",
      label: "Emeryci i renciści",
      proof:
        "Legitymacja ze zdjęciem albo legitymacja i dokument tożsamości ze zdjęciem.",
    },
    {
      id: "disability",
      tier: "reduced",
      label: "Osoby z niepełnosprawnością",
      proof:
        "Legitymacja osoby z niepełnosprawnością albo orzeczenie i dokument ze zdjęciem.",
    },
    {
      id: "companion",
      tier: "reduced",
      label: "Opiekun lub asystent osoby z niepełnosprawnością",
      maxPerAccompaniedGuest: 1,
      proof:
        "Wspólny udział. Jeżeli przysługuje bezpłatny wstęp, ma on pierwszeństwo.",
    },
    {
      id: "under-three",
      tier: "free",
      label: "Dzieci poniżej 3 lat",
      underAge: 3,
      proof: "Organizator może poprosić o dokument potwierdzający wiek.",
    },
    {
      id: "companion-under-sixteen",
      tier: "free",
      label: "Opiekun lub asystent osoby z niepełnosprawnością poniżej 16 lat",
      accompaniedGuestUnderAge: 16,
      maxPerAccompaniedGuest: 1,
      proof:
        "Organizator może sprawdzić wiek, niepełnosprawność lub status opiekuna.",
    },
  ],
  freeEntryNote:
    "Uprawnienie do bezpłatnego wstępu podlega ograniczeniom danej atrakcji.",
} as const satisfies {
  source: OfferSource;
  eligibility: readonly TicketRule[];
  freeEntryNote: string;
};

type PublishedRate = {
  amountGrosz: number;
  tier: Exclude<TicketTier, "free"> | "unspecified";
  weekdays?: readonly Weekday[];
};

type DatedPricing =
  | {
      status: "reference-only";
      source: OfferSource;
      rates: readonly PublishedRate[];
    }
  | { status: "not-verified"; source: "booking" };

type BookingSession = {
  startsAtLocal: string;
  // Kwoty z kasy w groszach. family2Plus2 obejmuje całą rodzinę.
  pricesGrosz: {
    adult: number;
    child0To3?: number;
    child4To18: number;
    student: number;
    senior: number;
    disability: number;
    family2Plus2?: number;
    group15PlusPerPerson?: number;
  };
};

type TicketProduct = {
  verifiedSessions?: readonly BookingSession[];
  name: string;
  includes: readonly AttractionId[];
  durationMinutes: number | null;
  pricing: DatedPricing;
  publishedSequence?: readonly AttractionId[];
  sources: readonly OfferSource[];
};

export const ticketProducts = {
  cinema: {
    name: "Kino 360°",
    includes: ["cinema"],
    durationMinutes: 30,
    pricing: {
      status: "reference-only",
      source: "cinema",
      rates: [
        { tier: "regular", amountGrosz: 4900 },
        { tier: "reduced", amountGrosz: 3900 },
      ],
    },
    sources: ["cinema", "booking"],
  },
  filmworld: {
    name: "FILMWORLD",
    includes: ["filmworld"],
    durationMinutes: 75,
    pricing: {
      status: "reference-only",
      source: "filmworld",
      rates: [
        { tier: "regular", amountGrosz: 7900 },
        { tier: "reduced", amountGrosz: 6900 },
      ],
    },
    sources: ["filmworld", "booking"],
  },
  filmworldAndCinema: {
    verifiedSessions: [
      {
        startsAtLocal: "2026-12-14T15:00",
        pricesGrosz: {
          adult: 10900,
          child0To3: 0,
          child4To18: 9900,
          student: 9900,
          senior: 9900,
          disability: 9900,
        },
      },
      {
        startsAtLocal: "2026-12-19T10:15",
        pricesGrosz: {
          adult: 10900,
          child0To3: 0,
          child4To18: 9900,
          student: 9900,
          senior: 9900,
          disability: 9900,
        },
      },
    ],
    name: "FILMWORLD + Kino 360°",
    includes: ["filmworld", "cinema"],
    durationMinutes: null,
    publishedSequence: ["filmworld", "cinema"],
    pricing: {
      status: "reference-only",
      source: "booking",
      rates: [
        { tier: "regular", amountGrosz: 10900 },
        { tier: "reduced", amountGrosz: 9900 },
      ],
    },
    sources: ["booking"],
  },
  marsAndCinema: {
    verifiedSessions: [
      {
        startsAtLocal: "2027-01-20T18:00",
        pricesGrosz: {
          adult: 13900,
          child4To18: 11900,
          student: 12900,
          senior: 11900,
          disability: 11900,
          family2Plus2: 43600,
          group15PlusPerPerson: 11900,
        },
      },
      {
        startsAtLocal: "2027-01-24T12:30",
        pricesGrosz: {
          adult: 15900,
          child0To3: 0,
          child4To18: 13900,
          student: 14900,
          senior: 13900,
          disability: 13900,
          family2Plus2: 49600,
          group15PlusPerPerson: 13900,
        },
      },
    ],
    name: "Roboty na Marsie i Kino 360°",
    includes: ["mars", "cinema"],
    durationMinutes: 120,
    publishedSequence: ["cinema", "mars"],
    pricing: {
      status: "reference-only",
      source: "home",
      rates: [
        { tier: "regular", amountGrosz: 13900, weekdays: [1, 2, 3, 4] },
        { tier: "regular", amountGrosz: 15900, weekdays: [5, 6, 7] },
      ],
    },
    sources: ["home", "booking", "mars"],
  },
  allAttractions: {
    verifiedSessions: [
      {
        startsAtLocal: "2027-01-23T16:30",
        pricesGrosz: {
          adult: 21900,
          child0To3: 0,
          child4To18: 16900,
          student: 17900,
          senior: 16900,
          disability: 16900,
          family2Plus2: 62800,
          group15PlusPerPerson: 16900,
        },
      },
      {
        startsAtLocal: "2027-01-25T17:30",
        pricesGrosz: {
          adult: 18900,
          child0To3: 0,
          child4To18: 13900,
          student: 14900,
          senior: 13900,
          disability: 13900,
          family2Plus2: 48000,
          group15PlusPerPerson: 13900,
        },
      },
    ],
    name: "Roboty na Marsie, Kino 360° i FILMWORLD",
    includes: ["mars", "cinema", "filmworld"],
    durationMinutes: 180,
    publishedSequence: ["mars", "cinema", "filmworld"],
    pricing: { status: "not-verified", source: "booking" },
    sources: ["booking", "mars", "faq"],
  },
} as const satisfies Readonly<Record<string, TicketProduct>>;

export type TicketProductId = keyof typeof ticketProducts;

export const flexVouchers = {
  source: "flex",
  requiresBookingOnline: true,
  pricesGrosz: {
    marsAndCinema: { regular: 15900, reduced: 14900 },
    allAttractions: { regular: 21900, reduced: 17900 },
  },
} as const satisfies {
  source: OfferSource;
  requiresBookingOnline: boolean;
  pricesGrosz: Partial<
    Record<TicketProductId, Record<"regular" | "reduced", number>>
  >;
};

export const visitInformation = {
  timeZone: "Europe/Warsaw",
  earliestEntry: {
    appliesTo: [
      "filmworld",
      "allAttractions",
    ] satisfies readonly TicketProductId[],
    mondayToFriday: "15:00",
    saturdayAndSunday: "10:15",
  },
  separatelyScheduled: ["cinema", "mars"] satisfies readonly AttractionId[],
  arrivalBeforeMinutes: 15,
  bistro: {
    mondayToFriday: ["09:00", "17:00"],
    saturdayAndSunday: ["11:00", "18:00"],
  },
  address: "ul. Ferdynanda Wspaniałego 1, 32-566 Nieporaz",
  phone: "+48 510 831 277",
  parkingIncludedWithTicket: true,
  sources: ["visit", "directions", "faq"] satisfies readonly OfferSource[],
} as const;

export const campaignTiming = {
  startDate: "2027-01-18",
  endDate: "2027-02-28",
  timeZone: visitInformation.timeZone,
  status: "concept",
  dateSpecificPricesVerified: false, // Dotyczy pełnego zakresu kampanii.
  availabilityVerified: false,
} as const;
