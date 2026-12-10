"use client";

import { useState } from "react";
import {
  changeTicketQuantity,
  initialTicketSelection,
  selectTicketProduct,
  type TicketSelection,
} from "@/features/ticket-calculator/ticket-calculator";
import { Expedition } from "./expedition";
import { Planner } from "./planner";

export function VisitTools() {
  const [date, setDate] = useState("");
  const [selection, setSelection] = useState(initialTicketSelection);

  function chooseProduct(product: TicketSelection["product"]) {
    setSelection((current) => selectTicketProduct(current, product, date));
  }

  return (
    <>
      <Planner onChooseProduct={chooseProduct} />
      <Expedition
        selection={selection}
        onChooseProduct={chooseProduct}
        date={date}
        onChangeDate={(nextDate) => {
          setDate(nextDate);
          setSelection((current) =>
            selectTicketProduct(current, current.product, nextDate),
          );
        }}
        onChangeCount={(id, change) =>
          setSelection((current) =>
            changeTicketQuantity(current, id, change, date),
          )
        }
      />
    </>
  );
}
