import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import { landingCopy } from "@/data/landing-copy";
import {
  attractions,
  campaignTiming,
  offerSources,
  ticketProducts,
  ticketRules,
} from "@/data/offer";
import {
  calculateTickets,
  getTicketGroups,
  getVisitWeekday,
  type TicketGroupId,
  type TicketSelection,
} from "@/features/ticket-calculator/ticket-calculator";
import { TicketSummary } from "./ticket-summary";

const dateFormatter = new Intl.DateTimeFormat("pl-PL", {
  dateStyle: "long",
  timeZone: "UTC",
});
const campaignDateRange = [campaignTiming.startDate, campaignTiming.endDate]
  .map((date) => dateFormatter.format(new Date(`${date}T00:00:00Z`)))
  .join(" – ");

type ExpeditionFieldsProps = {
  selection: TicketSelection;
  onChooseProduct: (product: TicketSelection["product"]) => void;
  onChangeCount: (id: TicketGroupId, change: 1 | -1) => void;
};

export function ExpeditionFields({
  selection,
  onChooseProduct,
  onChangeCount,
}: ExpeditionFieldsProps) {
  const [date, setDate] = useState("");
  const { product, counts, removedParticipants } = selection;
  const selectedProduct = product ? ticketProducts[product] : undefined;
  const includesCinema = selectedProduct?.includes.some(
    (attraction) => attraction === "cinema",
  );
  const includesMars = selectedProduct?.includes.some(
    (attraction) => attraction === "mars",
  );
  const includesFilmworld = selectedProduct?.includes.some(
    (attraction) => attraction === "filmworld",
  );
  const copy = landingCopy.expedition;
  const rules = getTicketGroups(product);
  const quote = calculateTickets(product, date, counts);
  const dateIsInvalid = date !== "" && getVisitWeekday(date) === null;
  const cinemaAge = attractions.cinema.age;
  const removalNotice =
    removedParticipants > 0
      ? `Usunięto z kalkulacji uczestników poniżej 3 lat: ${removedParticipants}.`
      : "";

  return (
    <div className="expedition-grid">
      <div className="expedition-controls">
        <div className="two-fields">
          <label className="field">
            {copy.productLabel}
            <select
              value={product}
              onChange={(event) => {
                const value = event.currentTarget.value;
                if (value === "" || Object.hasOwn(ticketProducts, value)) {
                  onChooseProduct(value as TicketSelection["product"]);
                }
              }}
            >
              <option value="">Wybierz pakiet</option>
              {Object.entries(ticketProducts).map(([id, { name }]) => (
                <option key={id} value={id}>
                  {name}
                </option>
              ))}
            </select>
          </label>
          <div className="expedition-date-field">
            <label className="field">
              {copy.dateLabel}
              <input
                type="date"
                min={campaignTiming.startDate}
                max={campaignTiming.endDate}
                value={date}
                onChange={(event) => setDate(event.currentTarget.value)}
                aria-describedby={
                  dateIsInvalid
                    ? "expedition-date-error expedition-date-range"
                    : "expedition-date-range"
                }
                aria-invalid={dateIsInvalid || undefined}
              />
            </label>
            <p className="form-note" id="expedition-date-range">
              {campaignDateRange}
            </p>
            {dateIsInvalid && (
              <p className="form-note form-feedback" id="expedition-date-error">
                Wybierz prawidłowy dzień z okresu kampanii.
              </p>
            )}
          </div>
        </div>
        {includesCinema && cinemaAge.status === "confirmed" && (
          <p className="form-note">
            Pakiet zawiera jeden seans Kina 360°. Udział od ukończenia{" "}
            {cinemaAge.minimumAge} lat. Osoby poniżej{" "}
            {attractions.cinema.companionRequiredUnder} lat wchodzą z opiekunem.
          </p>
        )}
        {includesMars && (
          <p className="form-note">
            Przed zakupem potwierdź dostępność wystawy Mars Colonization i
            zasady udziału dzieci.
          </p>
        )}
        {includesFilmworld && (
          <p className="form-note">
            Organizator nie podaje minimalnego wieku dla FILMWORLD. Osoby
            niepełnoletnie zwiedzają z opiekunem.
          </p>
        )}
        {removalNotice && (
          <p className="form-note form-feedback">{removalNotice}</p>
        )}
        <fieldset className="participant-fields">
          <legend>{copy.participantsLabel}</legend>
          <div className="participant-list">
            {rules.map(({ id, label, tier }) => (
              <div className="participant" key={id}>
                <span id={`participant-${id}`}>
                  {label}
                  {tier !== "regular" && (
                    <small className="participant-tier">
                      {tier === "free" ? "Wstęp bezpłatny" : "Bilet ulgowy"}
                    </small>
                  )}
                </span>
                <div
                  className="stepper"
                  role="group"
                  aria-labelledby={`participant-${id}`}
                >
                  <button
                    aria-label={`Zmniejsz liczbę: ${label}`}
                    type="button"
                    disabled={!counts[id]}
                    onClick={() => onChangeCount(id, -1)}
                  >
                    <Minus size={16} aria-hidden="true" />
                  </button>
                  <output aria-label={`Liczba: ${label}`} aria-live="off">
                    {counts[id] ?? 0}
                  </output>
                  <button
                    aria-label={`Zwiększ liczbę: ${label}`}
                    type="button"
                    onClick={() => onChangeCount(id, 1)}
                  >
                    <Plus size={16} aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </fieldset>
        <details className="ticket-eligibility">
          <summary>Uprawnienia do ulg i bezpłatnego wstępu</summary>
          <p className="form-note">
            Każdą osobę przypisz tylko do jednej grupy. Na jedną osobę z
            niepełnosprawnością przypada maksymalnie jeden towarzyszący opiekun
            lub asystent.
          </p>
          <dl>
            {ticketRules.eligibility.map((rule) => (
              <div key={rule.id}>
                <dt>
                  {rule.label}
                  {"underAge" in rule && rule.tier === "reduced"
                    ? ` (poniżej ${rule.underAge} lat)`
                    : ""}
                </dt>
                <dd>{rule.proof}</dd>
              </div>
            ))}
          </dl>
          <p className="form-note">
            {ticketRules.freeEntryNote}{" "}
            <a href={offerSources[ticketRules.source]}>Regulamin obiektu</a>
          </p>
        </details>
      </div>
      <TicketSummary quote={quote} removalNotice={removalNotice} />
    </div>
  );
}
