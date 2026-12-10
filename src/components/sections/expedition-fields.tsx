"use client";

import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import { landingCopy } from "@/data/landing-copy";
import {
  ticketProducts,
  ticketRules,
  type TicketProductId,
} from "@/data/offer";

export function ExpeditionFields() {
  const [product, setProduct] = useState<TicketProductId | "">("");
  const [counts, setCounts] = useState<Record<string, number>>({ regular: 1 });
  const selectedProduct = product ? ticketProducts[product] : undefined;
  const includesCinema = selectedProduct?.includes.some(
    (attraction) => attraction === "cinema",
  );
  const rules = ticketRules.eligibility.filter(
    (rule) => rule.id !== "under-three" || !includesCinema,
  );
  const copy = landingCopy.expedition;

  function changeCount(id: string, delta: number) {
    setCounts((current) => ({
      ...current,
      [id]: Math.max(0, (current[id] ?? 0) + delta),
    }));
  }

  return (
    <>
      <div className="two-fields">
        <label className="field">
          {copy.productLabel}
          <select
            value={product}
            onChange={(event) => {
              const value = event.currentTarget.value;
              if (value === "" || Object.hasOwn(ticketProducts, value)) {
                setProduct(value as TicketProductId | "");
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
        <label className="field">
          {copy.dateLabel}
          <input type="date" />
        </label>
      </div>
      {includesCinema && (
        <p className="form-note">
          Pakiet zawiera jeden seans Kina 360°. Udział od ukończenia 3 lat.
        </p>
      )}
      <fieldset className="participant-fields">
        <legend>{copy.participantsLabel}</legend>
        <div className="participant-list">
          {[{ id: "regular", label: "Bilet normalny" }, ...rules].map(
            ({ id, label }) => (
              <div className="participant" key={id}>
                <span id={`participant-${id}`}>{label}</span>
                <div
                  className="stepper"
                  role="group"
                  aria-labelledby={`participant-${id}`}
                >
                  <button
                    aria-label={`Zmniejsz liczbę: ${label}`}
                    type="button"
                    disabled={!counts[id]}
                    onClick={() => changeCount(id, -1)}
                  >
                    <Minus size={16} aria-hidden="true" />
                  </button>
                  <output aria-label={`Liczba: ${label}`}>
                    {counts[id] ?? 0}
                  </output>
                  <button
                    aria-label={`Zwiększ liczbę: ${label}`}
                    type="button"
                    onClick={() => changeCount(id, 1)}
                  >
                    <Plus size={16} aria-hidden="true" />
                  </button>
                </div>
              </div>
            ),
          )}
        </div>
      </fieldset>
    </>
  );
}
