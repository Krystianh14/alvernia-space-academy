import { Minus, Plus } from "lucide-react";
import { landingCopy } from "@/data/landing-copy";
import { campaignTiming, ticketProducts } from "@/data/offer";
import {
  calculateTickets,
  getTicketGroups,
  getVisitWeekday,
  type TicketGroupId,
  type TicketSelection,
} from "@/features/ticket-calculator/ticket-calculator";
import { TicketSummary } from "./ticket-summary";

const tierLabels = {
  regular: "Normalny",
  reduced: "Ulgowy",
  free: "Bezpłatny",
  special: "Specjalny",
};

type ExpeditionFieldsProps = {
  selection: TicketSelection;
  date: string;
  onChangeDate: (date: string) => void;
  onChooseProduct: (product: TicketSelection["product"]) => void;
  onChangeCount: (id: TicketGroupId, change: 1 | -1) => void;
};

export function ExpeditionFields({
  selection,
  date,
  onChangeDate,
  onChooseProduct,
  onChangeCount,
}: ExpeditionFieldsProps) {
  const { product, counts, removedParticipants } = selection;
  const selectedProduct = product ? ticketProducts[product] : undefined;
  const copy = landingCopy.expedition;
  const rules = getTicketGroups(product, date);
  const quote = calculateTickets(product, date, counts);
  const dateIsInvalid = date !== "" && getVisitWeekday(date) === null;
  const removalNotice =
    removedParticipants > 0
      ? `Usunięto z kalkulacji uczestników spoza dostępnych taryf: ${removedParticipants}.`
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
                onChange={(event) => onChangeDate(event.currentTarget.value)}
                aria-describedby={
                  dateIsInvalid ? "expedition-date-error" : undefined
                }
                aria-invalid={dateIsInvalid || undefined}
              />
            </label>
            {dateIsInvalid && (
              <p className="form-note form-feedback" id="expedition-date-error">
                Wybierz prawidłowy dzień z okresu kampanii.
              </p>
            )}
          </div>
        </div>
        {removalNotice && (
          <p className="form-note form-feedback">{removalNotice}</p>
        )}
        <fieldset className="participant-fields">
          <legend>{copy.participantsLabel}</legend>
          <div className="participant-list">
            {rules.map(({ id, label, tier }) => (
              <div className="participant" key={id}>
                <span>
                  <span id={`participant-${id}`}>{label}</span>
                  {id === "child-0-3" && (
                    <small className="participant-age">
                      {selectedProduct?.includes.some(
                        (attraction) => attraction === "cinema",
                      )
                        ? "Tylko dla 3-latków"
                        : "Przed ukończeniem 3 lat"}
                    </small>
                  )}
                </span>
                <span className="participant-tier">{tierLabels[tier]}</span>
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
      </div>
      <TicketSummary
        quote={quote}
        removalNotice={removalNotice}
        product={selectedProduct}
      />
    </div>
  );
}
