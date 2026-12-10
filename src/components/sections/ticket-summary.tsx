import { AnimatedValue } from "@/features/cinematic-motion/animated-value";
import { ActionLink } from "@/components/ui/action-link";
import { landingCopy } from "@/data/landing-copy";
import type { TicketProduct } from "@/data/offer";
import {
  groupMinimum,
  type TicketQuote,
} from "@/features/ticket-calculator/ticket-calculator";
import { TicketConditions } from "./ticket-conditions";

const money = new Intl.NumberFormat("pl-PL", {
  style: "currency",
  currency: "PLN",
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});
const asPln = (grosz: number) => money.format(grosz / 100);

const messages = {
  "choose-product": "Wybierz pakiet, aby rozpocząć wycenę.",
  "choose-date": "Wybierz dzień wizyty.",
  "invalid-date": "Wybierz poprawny dzień z okresu kampanii.",
  "no-participants": "Dodaj co najmniej jednego uczestnika.",
  "ineligible-participants": "Sprawdź dostępne taryfy dla wybranego dnia.",
  "needs-child-guardian": "Dodaj dorosłego opiekuna dla dziecka.",
  "group-minimum": `Bilet grupowy wymaga co najmniej ${groupMinimum} osób.`,
  "missing-rate": "Pełną cenę potwierdzisz w kasie.",
};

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
  const estimate = quote.status === "estimate" ? asPln(quote.totalGrosz) : null;

  return (
    <div className="expedition-summary">
      <p className="sr-only" role="status" aria-atomic="true">
        Uczestnicy: {quote.participantCount}.{" "}
        {quote.status === "estimate"
          ? `Koszt orientacyjny: ${estimate}.`
          : messages[quote.status]}{" "}
        {removalNotice}
      </p>
      <div className="ticket-summary-header">
        <div>
          <p className="eyebrow">{copy.estimateLabel}</p>
          <h3>
            <AnimatedValue
              className="animated-value"
              value={estimate ?? "Podsumowanie"}
            />
          </h3>
        </div>
        <p className="ticket-total">
          Uczestnicy: <strong>{quote.participantCount}</strong>
        </p>
      </div>
      {quote.lines.length > 0 && (
        <dl className="ticket-breakdown">
          {quote.lines.map(
            ({ id, label, count, unitPriceGrosz, subtotalGrosz }) => (
              <div key={id}>
                <dt>
                  {label}{" "}
                  <small>
                    {count} ×{" "}
                    {unitPriceGrosz === null
                      ? "cena w kasie"
                      : asPln(unitPriceGrosz)}
                    {unitPriceGrosz !== null &&
                      (id === "family" ? " / rodz." : " / os.")}
                  </small>
                </dt>
                <dd>{subtotalGrosz === null ? "—" : asPln(subtotalGrosz)}</dd>
              </div>
            ),
          )}
        </dl>
      )}
      <p className="form-note">
        {quote.status === "estimate"
          ? "Cenę i dostępność na wybrany dzień potwierdzisz w kasie."
          : messages[quote.status]}
      </p>
      <ActionLink href={copy.action.href} arrow="external">
        {copy.action.label}
      </ActionLink>
      <TicketConditions product={product} />
    </div>
  );
}
