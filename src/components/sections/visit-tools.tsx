"use client";

import { useState } from "react";
import {
  getTicketGroups,
  initialTicketSelection,
  selectTicketProduct,
  type TicketSelection,
} from "@/features/ticket-calculator/ticket-calculator";
import { Expedition } from "./expedition";
import { Planner } from "./planner";

export function VisitTools() {
  const [selection, setSelection] = useState(initialTicketSelection);

  function chooseProduct(product: TicketSelection["product"]) {
    setSelection((current) => selectTicketProduct(current, product));
  }

  return (
    <>
      <Planner onChooseProduct={chooseProduct} />
      <Expedition
        selection={selection}
        onChooseProduct={chooseProduct}
        onChangeCount={(id, change) =>
          setSelection((current) => {
            if (
              !getTicketGroups(current.product).some((group) => group.id === id)
            )
              return current;
            return {
              ...current,
              counts: {
                ...current.counts,
                [id]: Math.max(0, (current.counts[id] ?? 0) + change),
              },
            };
          })
        }
      />
    </>
  );
}
