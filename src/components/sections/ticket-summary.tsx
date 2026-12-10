import { ActionLink } from "@/components/ui/action-link";
import { landingCopy } from "@/data/landing-copy";
import {
  ticketProducts,
  type PublishedRate,
  type TicketProduct,
} from "@/data/offer";
import { TicketConditions } from "./ticket-conditions";
import type { TicketQuote } from "@/features/ticket-calculator/ticket-calculator";

const money = new Intl.NumberFormat("pl-PL", {
  style: "currency",
  currency: "PLN",
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});
const asPln = (grosz: number) => money.format(grosz / 100);

const tierLabels = {
  regular: "Normalny",
  reduced: "Ulgowy",
  free: "Wstęp bezpłatny",
  unspecified: "Taryfa nieokreślona",
};

const days = ["pon.", "wt.", "śr.", "czw.", "pt.", "sob.", "niedz."];

function rateLabel(rate: PublishedRate) {
  const groups: Record<string, string> = {
    school: "Dziecko 4–18 lat", student: "Student", pension: "Senior",
    disability: "Osoba z niepełnosprawnością", family: "Rodzina 2 + 2",
    group: "Grupowy (min. 15 osób)", "child-0-3": "Dziecko 0–3 lata",
  };
  const weekdays = rate.weekdays?.map((day) => days[day - 1]).join(", ");
  return [rate.group ? groups[rate.group] : tierLabels[rate.tier], weekdays].filter(Boolean).join(" · ");
}

export function TicketSummary({
  quote,
  removalNotice,
  product,
}: {
  quote: TicketQuote;
  removalNotice: string;
  product?: TicketProduct;
}) {
  const copy = landingCopy.expedition;
  const messages = {
    "choose-product": "Wybierz pakiet, aby rozpocząć wycenę.",
    "choose-date": "Wybierz dzień wizyty, aby sprawdzić stawki.",
    "invalid-date":
      "Wybrany dzień jest poza okresem kampanii lub data jest nieprawidłowa.",
    "no-participants": "Dodaj co najmniej jednego uczestnika.",
    "ineligible-participants":
      "Sprawdź, czy wszyscy uczestnicy mogą skorzystać z wybranego pakietu.",
    "unpaired-companions":
      "Dodaj osoby, którym towarzyszą opiekunowie lub asystenci.",
    "needs-child-guardian": "Dodaj opiekuna dla dziecka poniżej 3 lat.",
    "group-minimum": "Bilet grupowy jest dostępny od 15 osób.",
    "missing-rate": copy.priceUnavailable,
  };
  const estimate = quote.status === "estimate" ? asPln(quote.totalGrosz) : null;

  const rates = quote.referenceRates.filter(
    (rate) =>
      quote.status !== "estimate" ||
      !quote.lines.some(
        (line) =>
          line.tier === rate.tier && line.group === rate.group &&
          line.unitPriceGrosz === rate.amountGrosz,
      ),
  );
  const separateTickets =
    product && product.includes.length > 1
      ? [ticketProducts.cinema, ticketProducts.filmworld].filter((ticket) =>
          product.includes.includes(ticket.includes[0]),
        )
      : [];

  return (
    <div className="expedition-summary">
      <p className="eyebrow">{copy.estimateLabel}</p>
      <p className="sr-only" role="status" aria-atomic="true">
        Uczestnicy: {quote.participantCount}.{" "}
        {quote.status === "estimate"
          ? `Koszt orientacyjny: ${estimate}.`
          : messages[quote.status]}{" "}
        {removalNotice}
      </p>
      <h3>
        {estimate ??
          (quote.status === "missing-rate"
            ? "Sprawdź cenę w kasie"
            : "Podsumowanie")}
      </h3>
      <p className="ticket-total">
        Uczestnicy: <strong>{quote.participantCount}</strong>
      </p>
      {quote.status === "estimate" ? (
        <dl className="ticket-breakdown">
          {quote.lines.map(({ tier, group, label, count, unitPriceGrosz, subtotalGrosz }) => (
            <div key={group ?? tier}>
              <dt>
                {label ?? tierLabels[tier]}{" "}
                <small>
                  {count} × {asPln(unitPriceGrosz)}
                </small>
              </dt>
              <dd>{asPln(subtotalGrosz)}</dd>
            </div>
          ))}
        </dl>
      ) : (
        <p className="section-description">{messages[quote.status]}</p>
      )}
      {rates.length > 0 && (
        <div className="ticket-reference">
          <h4>
            {rates.some((rate) => rate.tier === "unspecified")
              ? "Opublikowane ceny referencyjne"
              : "Opublikowane ceny jednostkowe"}
          </h4>
          <dl className="ticket-breakdown">
            {rates.map((rate, index) => (
              <div key={index}>
                <dt>{rateLabel(rate)}</dt>
                <dd>{asPln(rate.amountGrosz)}{rate.group !== "family" && " / os."}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}
      {separateTickets.length > 0 && quote.status !== "estimate" && (
        <details
          className="ticket-eligibility ticket-separate-prices"
          open={rates.length === 0 || undefined}
        >
          <summary>Ceny biletów kupowanych osobno</summary>
          <p className="form-note">
            Opublikowane stawki pojedynczych atrakcji. Cena pakietu wymaga
            potwierdzenia w kasie.
          </p>
          <dl>
            {separateTickets.map((ticket) => (
              <div key={ticket.name}>
                <dt>{ticket.name}</dt>
                <dd>
                  {ticket.pricing.rates
                    .map(
                      (rate) =>
                        `${tierLabels[rate.tier]}: ${asPln(rate.amountGrosz)}`,
                    )
                    .join(" · ")}
                </dd>
              </div>
            ))}
          </dl>
        </details>
      )}
      <p className="form-note">
        {quote.status === "estimate"
          ? product?.name === ticketProducts.filmworldAndCinema.name
            ? "Cena orientacyjna według cennika z grudnia 2026. Aktualną cenę i dostępność sprawdź w kasie."
            : copy.estimateNote
          : "Wybór dnia służy planowaniu wizyty. Aktualną cenę i dostępność potwierdzisz w kasie."}
      </p>
      <TicketConditions product={product} />
      <ActionLink href={copy.action.href} arrow="external">
        {copy.action.label}
      </ActionLink>
    </div>
  );
}
